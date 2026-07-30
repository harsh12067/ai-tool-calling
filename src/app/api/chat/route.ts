import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText, tool } from 'ai';
import { seoAnalyzerSchema, analyzeWebsiteAction } from '../../../tools/seo-analyzer';
import { leadScorerSchema, scoreLeadAction } from '../../../tools/lead-scorer';

// Allow responses to stream
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const { messages } = await req.json();
  const lastMessage = messages[messages.length - 1];
  const userPrompt = lastMessage?.content || '';

  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const customGoogle = createGoogleGenerativeAI({
        apiKey,
      });

      const result = streamText({
        model: customGoogle('gemini-1.5-flash'),
        messages,
        system: `You are an expert sales, developer operations, and marketing assistant. 
You help analyze website SEO details and score inbound enterprise leads.
You have access to two tools:
- analyzeWebsite: Use this when the user asks to analyze, check, audit, or review a website, URL, domain, or its SEO/metadata.
- scoreLead: Use this when the user asks to score, evaluate, prioritize, or check a sales lead, contact, or email address.

Be professional, concise, and direct. Explain what you are doing before invoking the tool, and summarize key insights after the tool results are displayed.`,
        tools: {
          analyzeWebsite: tool({
            description: 'Analyzes a website URL and extracts SEO tags, word count, and load time performance.',
            inputSchema: seoAnalyzerSchema,
            execute: analyzeWebsiteAction,
          }),
          scoreLead: tool({
            description: 'Evaluates a sales lead email, company size, use-case, and budget to calculate fit score and priority tier.',
            inputSchema: leadScorerSchema,
            execute: scoreLeadAction,
          }),
        },
      });

      return result.toUIMessageStreamResponse();
    } catch (err: any) {
      console.error('Error invoking Google Gemini stream:', err);
      // Fallback to simulator on API error
    }
  }

  // --- SANDBOX SIMULATOR MODE ---
  // If no API key is provided, we simulate the LLM stream and tool execution workflow.
  // This allows the capstone app to work out-of-the-box and stream all 4 UI states beautifully.

  // Parse prompt to determine which tool to call
  const lowercasePrompt = userPrompt.toLowerCase();
  let toolToCall: 'analyzeWebsite' | 'scoreLead' | null = null;
  let simulatedArgs: any = {};

  // Simple heuristic router for simulation
  if (lowercasePrompt.includes('http') || lowercasePrompt.includes('.com') || lowercasePrompt.includes('.org') || lowercasePrompt.includes('.net') || lowercasePrompt.includes('analyze') || lowercasePrompt.includes('seo') || lowercasePrompt.includes('website')) {
    toolToCall = 'analyzeWebsite';
    // Extract URL if present
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urlMatch = userPrompt.match(urlRegex);
    let extractedUrl = urlMatch ? urlMatch[0] : '';
    if (!extractedUrl) {
      // Fallback extract domain name
      const domainRegex = /([a-zA-Z0-9-]+\.[a-zA-Z]{2,6})/g;
      const domainMatch = userPrompt.match(domainRegex);
      extractedUrl = domainMatch ? `https://${domainMatch[0]}` : 'https://vercel.com';
    }
    simulatedArgs = {
      url: extractedUrl,
      depth: lowercasePrompt.includes('deep') ? 'deep' : 'shallow',
    };
  } else if (lowercasePrompt.includes('@') || lowercasePrompt.includes('score') || lowercasePrompt.includes('lead') || lowercasePrompt.includes('sales') || lowercasePrompt.includes('budget')) {
    toolToCall = 'scoreLead';
    // Extract email
    const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi;
    const emailMatch = userPrompt.match(emailRegex);
    const email = emailMatch ? emailMatch[0] : 'enterprise-lead@stripe.com';
    
    // Extract company size
    let companySize = '51-200';
    if (lowercasePrompt.includes('1000') || lowercasePrompt.includes('large')) companySize = '1000+';
    else if (lowercasePrompt.includes('200') || lowercasePrompt.includes('500')) companySize = '201-1000';
    else if (lowercasePrompt.includes('50') || lowercasePrompt.includes('100')) companySize = '51-200';
    else if (lowercasePrompt.includes('10') || lowercasePrompt.includes('small')) companySize = '11-50';
    else if (lowercasePrompt.includes('1') || lowercasePrompt.includes('micro')) companySize = '1-10';

    // Extract budget
    let estimatedBudget = 35000;
    const budgetMatch = userPrompt.match(/budget[^\d]*(\d+)/i);
    if (budgetMatch && budgetMatch[1]) {
      estimatedBudget = parseInt(budgetMatch[1], 10);
    }

    simulatedArgs = {
      email,
      companySize,
      useCase: 'Interested in deploying AI agent workflows for automated customer success triage and code correction.',
      estimatedBudget,
    };
  }

  // Create stream encoding helper
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const sendPart = (type: string, data: any) => {
        const line = `${type}:${JSON.stringify(data)}\n`;
        controller.enqueue(encoder.encode(line));
      };

      try {
        if (toolToCall === 'analyzeWebsite') {
          // 1. Send initial text message explaining what tool we are calling
          sendPart('0', 'Initializing SEO metadata scan... Connecting to crawler. ');
          await new Promise((r) => setTimeout(r, 600));

          // 2. Stream partial tool arguments to trigger "Input Streaming" state
          const toolCallId = 'call_seo_' + Math.random().toString(36).substring(2, 9);
          sendPart('9', {
            toolCallId,
            toolName: 'analyzeWebsite',
            args: { url: simulatedArgs.url.slice(0, 8) },
          });
          await new Promise((r) => setTimeout(r, 600));

          // 3. Send final complete arguments to trigger "Input Available (Waiting for server)" state
          sendPart('9', {
            toolCallId,
            toolName: 'analyzeWebsite',
            args: simulatedArgs,
          });

          // 4. Execute the actual tool function on the server side
          let result;
          try {
            result = await analyzeWebsiteAction(simulatedArgs);
            // 5. Send tool result
            sendPart('a', {
              toolCallId,
              toolName: 'analyzeWebsite',
              args: simulatedArgs,
              result,
            });

            // 6. Send final follow-up text summary
            sendPart('0', `\n\nCompleted SEO audit for **${simulatedArgs.url}**. The site has an SEO health score of **${result.score}/100** with **${result.issues.filter(i => i.type === 'error').length} critical issues** and **${result.issues.filter(i => i.type === 'warning').length} warnings**. Check the report preview card above.`);
          } catch (execError: any) {
            // Send failed tool result to show "Output Error" state
            sendPart('a', {
              toolCallId,
              toolName: 'analyzeWebsite',
              args: simulatedArgs,
              result: { success: false, error: execError.message || 'Crawler connection failed.' },
            });
            sendPart('0', `\n\n⚠️ **Error**: Failed to complete analysis. ${execError.message}`);
          }
        } else if (toolToCall === 'scoreLead') {
          // 1. Send initial text explaining tool selection
          sendPart('0', 'Connecting to Sales CRM database and domain enrichment index... ');
          await new Promise((r) => setTimeout(r, 600));

          // 2. Stream partial tool arguments to trigger "Input Streaming" state
          const toolCallId = 'call_lead_' + Math.random().toString(36).substring(2, 9);
          sendPart('9', {
            toolCallId,
            toolName: 'scoreLead',
            args: { email: simulatedArgs.email.split('@')[0] + '@' },
          });
          await new Promise((r) => setTimeout(r, 600));

          // 3. Send final complete arguments to trigger "Input Available (Waiting for server)" state
          sendPart('9', {
            toolCallId,
            toolName: 'scoreLead',
            args: simulatedArgs,
          });

          // 4. Execute the actual tool function on the server side
          let result;
          try {
            result = await scoreLeadAction(simulatedArgs);
            // 5. Send tool result
            sendPart('a', {
              toolCallId,
              toolName: 'scoreLead',
              args: simulatedArgs,
              result,
            });

            // 6. Send final summary text
            sendPart('0', `\n\nProcessed lead **${simulatedArgs.email}**. Rated as **${result.fitRating} fit** (${result.score}/100) and prioritized as a **${result.priorityTier} account**. Auto-enrichment indicates estimated company revenue of **${result.enrichment.estimatedRevenue}** in the **${result.enrichment.industry}** industry.`);
          } catch (execError: any) {
            // Send failed tool result to show "Output Error" state
            sendPart('a', {
              toolCallId,
              toolName: 'scoreLead',
              args: simulatedArgs,
              result: { success: false, error: execError.message || 'CRM query failed.' },
            });
            sendPart('0', `\n\n⚠️ **Error**: CRM Enrichment failed. ${execError.message}`);
          }
        } else {
          // Default conversational path
          const welcomeText = `👋 Hello! I am your AI Developer and Sales assistant. I can call server-side tools to help you with the following tasks:

1. **Website SEO & Metadata Analyzer**
   - *Example prompt*: "Analyze SEO for https://github.com" or "Audit website vercel.com"
   - *Error testing*: "Audit fail.com" or "Analyze error.org"

2. **Enterprise Lead Scorer**
   - *Example prompt*: "Score lead sales@stripe.com, size 1000+, budget 80000"
   - *Error testing*: "Score lead error@test.com"

Please prompt me with one of the options above to trigger the tool calling workflow!`;
          
          // Stream word by word
          const words = welcomeText.split(' ');
          for (const word of words) {
            sendPart('0', word + ' ');
            await new Promise((r) => setTimeout(r, 30));
          }
        }
      } catch (err: any) {
        sendPart('0', `\n\nSystem Error encountered: ${err.message}`);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'x-vercel-ai-data-stream': 'v1',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}
