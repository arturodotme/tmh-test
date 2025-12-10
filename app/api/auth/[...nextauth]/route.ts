// Endpoint de NextAuth para autenticación con credenciales usando Prisma
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "@/lib/prisma"
import { verifyPassword } from "@/lib/auth"

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        correo: { label: "Correo", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.correo || !credentials?.password) {
          return null
        }

        const usuario = await prisma.usuario.findUnique({
          where: { correo: credentials.correo }
        })

        if (!usuario) {
          return null
        }

        const isValid = await verifyPassword(credentials.password, usuario.password)

        if (!isValid) {
          return null
        }

        return {
          id: usuario.id,
          name: usuario.nombre,
          email: usuario.correo,
          role: usuario.role,
          image: usuario.avatar
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role as string
        session.user.id = token.id as string
      }
      return session
    }
  },
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt"
  }
})

export { handler as GET, handler as POST }