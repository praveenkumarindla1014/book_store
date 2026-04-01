import Navbar from "../components/Navbar";

function ReadOnline() {
  const sampleContent = `Chapter 1: The Beginning

The morning sun cast long shadows across the quiet street as Sarah stepped out of her apartment building. She took a deep breath of the crisp autumn air, feeling the weight of the day ahead. Her briefcase felt heavier than usual, filled with documents that would determine the course of her career.

As she walked toward the subway station, Sarah couldn't shake the feeling that something was different today. The city seemed quieter, more still, as if holding its breath in anticipation of what was to come. She quickened her pace, her heels clicking rhythmically against the pavement.

The subway car was unusually empty for this time of morning. Sarah found a seat near the window and pulled out her phone, scrolling through messages that had accumulated overnight. Each notification seemed more urgent than the last, demanding her attention and pulling her in different directions.

When the train arrived at her stop, Sarah gathered her things and stepped onto the platform. The station was bustling with commuters, all moving with purpose toward their destinations. She navigated through the crowd, her mind already racing ahead to the meeting that awaited her.

The walk to her office building was short but felt like an eternity. With each step, Sarah rehearsed what she would say, how she would present her ideas, and how she would handle any objections that might arise. This was her moment, and she couldn't afford to let it slip away.

As she approached the glass doors of the building, Sarah paused for a moment to collect herself. She straightened her jacket, checked her reflection in the glass, and took one final deep breath. Then, with determination in her eyes, she pushed open the door and stepped inside, ready to face whatever challenges lay ahead.`;

  const lines = sampleContent.split('\n').slice(0, 30).join('\n');

  return (
    <>
      <Navbar />
      <div className="reader-container">
        <h1 className="reader-title">📖 Online Reader</h1>
        <div className="reader-box">
          <pre className="reader-content">{lines}</pre>
        </div>
      </div>
    </>
  );
}

export default ReadOnline;
