import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createStreamingChat } from '@/lib/gemini'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { messages } = await req.json()
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const userMessage = messages[messages.length - 1]

    // Save user message
    await prisma.chatMessage.create({
      data: {
        userId: session.user.id,
        role: 'user',
        content: userMessage.content,
      },
    })

    // Create streaming response
    const stream = await createStreamingChat(messages)

    let fullContent = ''

    const readable = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder()

        try {
          for await (const chunk of stream.stream) {
            const text = chunk.text()
            if (text) {
              fullContent += text
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`))
            }
          }

          // Extract prediction if present
          const predictionMatch = fullContent.match(
            /PREDICTION:\s*([^|]+)\s*\|\s*CONFIDENCE:\s*([^|]+)\s*\|\s*SPECIALIST:\s*(.+?)(?:\n|$)/i
          )
          const prediction = predictionMatch
            ? `${predictionMatch[1].trim()}|${predictionMatch[2].trim()}|${predictionMatch[3].trim()}`
            : null

          // Save assistant message
          await prisma.chatMessage.create({
            data: {
              userId: session.user.id,
              role: 'assistant',
              content: fullContent,
              prediction,
            },
          })

          controller.enqueue(encoder.encode(`data: [DONE]\n\n`))
          controller.close()
        } catch (err) {
          controller.error(err)
        }
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    })
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    console.error('Chat error:', err)
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const messages = await prisma.chatMessage.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'asc' },
      take: 100,
    })

    return NextResponse.json({ messages })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
