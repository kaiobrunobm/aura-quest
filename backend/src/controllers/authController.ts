import { Request, Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import prisma from '../config/prisma';
import jwt from 'jsonwebtoken';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const verifyGoogleToken = async (req: Request, res: Response) => {
  const { idToken } = req.body;
  console.log('Received ID Token for verification:', idToken ? 'Yes (length: ' + idToken.length + ')' : 'No');

  if (!idToken) {
    return res.status(400).json({ error: 'idToken is required' });
  }

  try {
    console.log('Verifying token with audience:', process.env.GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    console.log('Token payload:', payload ? 'Retrieved successfully' : 'NULL');
    if (!payload || !payload.sub || !payload.email) {
      console.log('Invalid payload content:', payload);
      return res.status(401).json({ error: 'Invalid token payload' });
    }

    const { sub: googleId, email, name, picture: avatarUrl } = payload;
    console.log('Google User Data:', { googleId, email, name });

    console.log('Searching for user in database...');
    let user = await prisma.user.findUnique({
      where: { googleId },
      include: {
        groupsJoined: true,
      }
    });

    if (!user) {
      console.log('User not found, creating new user...');
      user = await prisma.user.create({
        data: {
          googleId,
          email,
          name,
          avatarUrl,
        },
        include: {
          groupsJoined: true,
        }
      });
      console.log('New user created:', user.id);
    } else {
      console.log('User found:', user.id);
    }

    console.log('Signing JWT...');
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    );
    console.log('JWT signed successfully');

    res.json({
      user,
      token,
    });
  } catch (error: any) {
    console.error('Error verifying Google token:', error.message || error);
    if (error.stack) {
      console.error('Error stack:', error.stack);
    }
    res.status(401).json({ error: 'Authentication failed', details: error.message });
  }
};
