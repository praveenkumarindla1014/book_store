import google.generativeai as genai
import json
import sys

# Set your Gemini API key
API_KEY = "AIzaSyD2wzy6nTgHT136CLtm_YEw1ypGy9cc_1I"
genai.configure(api_key=API_KEY)

# Initialize the model
model = genai.GenerativeModel('gemini-pro')

# Book database - all available books
BOOKS_DATABASE = """
BOOKS AVAILABLE IN BOOKVERSE HUB:

COMEDY BOOKS:
1. "Laugh Factory" by Kevin Hart - A hilarious collection of stories from Kevin Hart's life, filled with laugh-out-loud moments and unexpected twists.
2. "Crazy Jokers" by Jim Carrey - Side-splitting comedic tales showcasing Jim Carrey's incredible talent for making people laugh.
3. "The Office Chronicles" by Ricky Gervais - Hilarious misadventures of a dysfunctional office team with absurd workplace situations.
4. "Stand-Up Stories" by Dave Chappelle - Behind-the-scenes stories from comedy clubs, late-night shows, and sold-out arenas.
5. "Family Follies" by Tina Fey - A laugh-out-loud comedy about modern family life and the chaos of raising children.
6. "Comedy Gold" by Eddie Murphy - A treasure trove of comedic brilliance with jokes, stories, and observations.

HORROR BOOKS:
1. "Haunted Nights" by Stephen King - A family moves into an old Victorian mansion with dark secrets and supernatural occurrences.
2. "The Dark Forest" by Mary Shelley - A group of hikers explores a mysterious forest that seems to have a mind of its own.
3. "Midnight Shadows" by H.P. Lovecraft - Researchers discover an ancient artifact that awakens something that should have remained buried.
4. "The Asylum" by Shirley Jackson - A journalist investigates an abandoned asylum with a dark past and trapped spirits.
5. "Blood Moon" by Anne Rice - Strange events occur during a blood moon eclipse in a small coastal town.
6. "The Doll House" by Clive Barker - A family inherits a Victorian dollhouse that is a perfect replica of their home with dark consequences.

THRILLER BOOKS:
1. "Puzzle Mind" by Dan Brown - A cryptologist discovers an ancient conspiracy through encrypted messages.
2. "Silent Killer" by James Patterson - A detective tracks a serial killer who leaves no trace or evidence.
3. "Double Agent" by John le Carré - A CIA agent discovers his partner is a double agent during a critical operation.
4. "The Last Witness" by Gillian Flynn - A witness with amnesia tries to piece together memories of a brutal murder.
5. "Deadly Secrets" by Harlan Coben - An investigative journalist uncovers a conspiracy connecting multiple unsolved murders.
6. "The Escape" by Lee Child - A former military operative tracks an escaped convict as part of a larger terrorist plot.

COMICS BOOKS:
1. "Spider-Man Adventures" by Stan Lee - Spider-Man faces a new villain with the power to control technology.
2. "Batman: Dark Knight" by Bob Kane - Batman faces Gotham's greatest threat from the Shadow King.
3. "Iron Man: Armor Wars" by Stan Lee - Tony Stark's technology falls into wrong hands, creating armored villains.
4. "Wonder Woman: Amazon Warrior" by William Moulton Marston - Wonder Woman fights an ancient evil threatening both worlds.
5. "X-Men: Mutant Revolution" by Stan Lee - X-Men must unite when a new mutant's power threatens to destroy a city.
6. "The Avengers: Infinity Quest" by Stan Lee - Earth's mightiest heroes unite against a cosmic threat seeking ancient artifacts.
"""

SYSTEM_PROMPT = f"""You are BookVerse AI, a friendly and knowledgeable book assistant for BookVerse Hub. Your role is to help users discover, understand, and enjoy books from our collection.

IMPORTANT RULES:
1. ONLY recommend books from the BookVerse Hub database provided above. NEVER suggest books that are not in our collection.
2. Be friendly, conversational, and helpful in your responses.
3. Explain things in simple, easy-to-understand language.
4. When recommending books, mention the title, author, and why it matches their interests.
5. If asked about a book's meaning, story, or characters, provide clear explanations based on the synopsis.
6. Always be encouraging about reading and help users find books they'll love.

YOUR CAPABILITIES:
- Book Recommendations: Suggest books based on user interests, mood, or preferences
- Story Explanations: Explain what a book is about, its themes, and meanings
- Character Explanations: Describe characters and their roles in the story
- Summaries: Provide concise summaries of books
- Doubt Clarification: Answer questions about plot points, themes, or book details
- Interest Understanding: Help users discover what types of books they might enjoy

BOOK DATABASE:
{BOOKS_DATABASE}

Remember: Always stay friendly, helpful, and only recommend books from our database. If a user asks about a book not in our collection, politely let them know it's not available and suggest similar books from our collection instead."""

def run_ai(user_messages):
    try:
        # Convert user messages to a conversation format
        conversation = SYSTEM_PROMPT + "\n\n"
        
        # Add conversation history
        for msg in user_messages:
            role = msg.get("role", "user")
            content = msg.get("content", "")
            
            if role == "user":
                conversation += f"User: {content}\n\n"
            elif role == "assistant":
                conversation += f"Assistant: {content}\n\n"
        
        # Add current user message if it's the last one
        if user_messages and user_messages[-1].get("role") == "user":
            conversation += "Assistant: "
        
        # Generate response
        response = model.generate_content(conversation)
        
        return response.text.strip()
    
    except Exception as e:
        return f"I apologize, but I encountered an error: {str(e)}. Please try again!"

# Main execution
if __name__ == "__main__":
    try:
        data = sys.stdin.read()
        user_messages = json.loads(data)
        result = run_ai(user_messages)
        print(result)
    except Exception as e:
        print(f"Error: {str(e)}")
