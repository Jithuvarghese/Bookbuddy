// AI Recommendation Service
// Note: You'll need to add your OpenAI API key to the environment variables
// Create a .env file in the root directory and add: REACT_APP_OPENAI_API_KEY=your_api_key_here

const OPENAI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY;

export const getAIRecommendations = async (searchQuery, currentBooks = []) => {
  if (!OPENAI_API_KEY) {
    // Return fallback recommendations if no API key
    return getFallbackRecommendations(searchQuery);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful book recommendation assistant. Provide 5 book recommendations based on the user\'s search query. Return the response as a JSON array with objects containing: title, author, reason (why this book is recommended), and genre.'
          },
          {
            role: 'user',
            content: `Based on the search query "${searchQuery}", recommend 5 similar books. Current books found: ${currentBooks.map(book => book.title).join(', ')}`
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Try to parse as JSON, fallback to text parsing if needed
    try {
      const recommendations = JSON.parse(content);
      return recommendations;
    } catch (parseError) {
      // If JSON parsing fails, return fallback recommendations
      console.warn('Failed to parse AI response as JSON, using fallback');
      return getFallbackRecommendations(searchQuery);
    }
    
  } catch (error) {
    console.error('Error getting AI recommendations:', error);
    // Return fallback recommendations instead of throwing
    return getFallbackRecommendations(searchQuery);
  }
};

// Fallback recommendations when AI is not available
const getFallbackRecommendations = (searchQuery) => {
  const fallbackBooks = {
    'fiction': [
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", reason: "A classic American novel about the Jazz Age", genre: "Fiction" },
      { title: "1984", author: "George Orwell", reason: "Dystopian fiction that remains relevant today", genre: "Fiction" },
      { title: "To Kill a Mockingbird", author: "Harper Lee", reason: "Powerful story about justice and morality", genre: "Fiction" },
      { title: "Pride and Prejudice", author: "Jane Austen", reason: "Timeless romance and social commentary", genre: "Fiction" },
      { title: "The Catcher in the Rye", author: "J.D. Salinger", reason: "Coming-of-age story that resonates with many", genre: "Fiction" }
    ],
    'mystery': [
      { title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", reason: "Compelling mystery with strong characters", genre: "Mystery" },
      { title: "Gone Girl", author: "Gillian Flynn", reason: "Psychological thriller with unexpected twists", genre: "Mystery" },
      { title: "The Big Sleep", author: "Raymond Chandler", reason: "Classic hard-boiled detective fiction", genre: "Mystery" },
      { title: "In the Woods", author: "Tana French", reason: "Atmospheric Irish mystery", genre: "Mystery" },
      { title: "The Murder of Roger Ackroyd", author: "Agatha Christie", reason: "Masterpiece of detective fiction", genre: "Mystery" }
    ],
    'science': [
      { title: "A Brief History of Time", author: "Stephen Hawking", reason: "Accessible introduction to cosmology", genre: "Science" },
      { title: "The Selfish Gene", author: "Richard Dawkins", reason: "Revolutionary perspective on evolution", genre: "Science" },
      { title: "Sapiens", author: "Yuval Noah Harari", reason: "Fascinating history of humankind", genre: "Science" },
      { title: "The Immortal Life of Henrietta Lacks", author: "Rebecca Skloot", reason: "Important story about medical ethics", genre: "Science" },
      { title: "Cosmos", author: "Carl Sagan", reason: "Beautiful exploration of the universe", genre: "Science" }
    ],
    'default': [
      { title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", reason: "Compelling story about fame and secrets", genre: "Fiction" },
      { title: "Atomic Habits", author: "James Clear", reason: "Practical guide to building good habits", genre: "Self-Help" },
      { title: "Educated", author: "Tara Westover", reason: "Powerful memoir about education and family", genre: "Memoir" },
      { title: "The Midnight Library", author: "Matt Haig", reason: "Thought-provoking story about life choices", genre: "Fiction" },
      { title: "Becoming", author: "Michelle Obama", reason: "Inspiring memoir from former First Lady", genre: "Memoir" }
    ]
  };

  const query = searchQuery.toLowerCase();
  if (query.includes('fiction') || query.includes('novel')) {
    return fallbackBooks.fiction;
  } else if (query.includes('mystery') || query.includes('thriller')) {
    return fallbackBooks.mystery;
  } else if (query.includes('science') || query.includes('physics') || query.includes('biology')) {
    return fallbackBooks.science;
  } else {
    return fallbackBooks.default;
  }
};

export const getBookAnalysis = async (bookTitle, bookDescription) => {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not found. Please add REACT_APP_OPENAI_API_KEY to your .env file.');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a book analysis expert. Provide a brief analysis of the book including key themes, target audience, and why someone might enjoy it.'
          },
          {
            role: 'user',
            content: `Analyze this book: "${bookTitle}" - ${bookDescription}`
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error getting book analysis:', error);
    throw error;
  }
};
