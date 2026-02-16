import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

// Mock user database
const mockUsers = [
  {
    id: '1',
    email: 'admin@pacbiz.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
  },
  {
    id: '2',
    email: 'tech@pacbiz.com',
    password: 'tech123',
    name: 'Tech User',
    role: 'technician',
  },
  {
    id: '3',
    email: 'user@pacbiz.com',
    password: 'user123',
    name: 'Regular User',
    role: 'user',
  },
];

const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          // Mock authentication - check against mock users
          const user = mockUsers.find(
            u => u.email === credentials?.email && u.password === credentials?.password
          );
          
          if (user) {
            return {
              id: user.id,
              email: user.email,
              name: user.name,
              role: user.role,
              token: 'mock-jwt-token-' + user.id,
            };
          }
          return null;
        } catch (error: any) {
          throw new Error(error.message || 'Login failed');
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.accessToken = user.token;
      }
      return token;
    },
    async session({ session, token }: any) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.accessToken = token.accessToken;
      return session;
    }
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt' as const,
    maxAge: 24 * 60 * 60, // 24 hours
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
