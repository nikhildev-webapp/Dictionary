import { useState } from "react"

const App = () => {
  const [word, setWord] = useState('');
  const [meaning, setMeaning] = useState('');
  //create a async funtion to fetch data from api when user enter any word
  async function searchWord() {
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    const response = await fetch(url);
    const data = await response.json();

   if (data && data[0] && data[0].meanings) {
    const def = data[0].meanings[0].definitions[0].definition;
    const example = data[0].meanings[0].definitions[0].example;
    const audio = data[0].phonetics[0]?.audio;

    setMeaning(`${def}${example ? `\nExample: ${example}` : ""}`);

    // Play sound if available
    if (audio) {
      const sound = new Audio(audio);
      sound.play();
    }
  } else {
    setMeaning("Sorry, no meaning found 😔");
  }
  }

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px',fontFamily:'Arial'}}>
          <h1 style={{color:'green'}}>Dictionary</h1>
        <input type="text" placeholder="Search word" value={word} onChange={(e) => setWord(e.target.value)} style={{
          padding: '10px',
          fontSize: '16px',
          width: '200px',
          marginRight:'10px'
        }}/>
        
        <button onClick={searchWord}>Search</button>
        <h2 style={{ marginTop: '30px' }}>Meaning:</h2>
        <p style={{fontSize:'18px',color:'darkblue'}}>{meaning}</p>
      </div>
    </>
  )
}

export default App