# AI Recommendations Setup

To enable AI-powered book recommendations, you need to set up an OpenAI API key.

## Setup Instructions

1. **Get an OpenAI API Key:**
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Sign up or log in to your account
   - Create a new API key

2. **Add the API Key to Your Project:**
   - Create a `.env` file in the root directory of your project
   - Add the following line:
   ```
   REACT_APP_OPENAI_API_KEY=your_actual_api_key_here
   ```
   - Replace `your_actual_api_key_here` with your actual OpenAI API key

3. **Restart Your Development Server:**
   - Stop your current development server (Ctrl+C)
   - Run `npm start` again

## Features Enabled with AI

- **AI Book Recommendations**: Get personalized book suggestions based on your search
- **Smart Analysis**: AI analyzes your search patterns to suggest similar books
- **Contextual Suggestions**: Recommendations are based on the books you're currently viewing

## Cost Information

- OpenAI API usage is pay-per-use
- Typical cost for recommendations: $0.001-0.01 per request
- You can set usage limits in your OpenAI account

## Alternative AI Services

You can also modify the code to use other AI services like:
- Google Gemini API
- Anthropic Claude API
- Azure OpenAI Service

## Troubleshooting

If you see "OpenAI API key not found" error:
1. Make sure your `.env` file is in the root directory
2. Ensure the variable name is exactly `REACT_APP_OPENAI_API_KEY`
3. Restart your development server after adding the key
4. Check that your API key is valid and has sufficient credits
