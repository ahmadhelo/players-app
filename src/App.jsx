import { useState } from 'react'

import './App.css'

function App() {
    const [name, setName] = useState('')
    const [players, setPlayers] = useState([])
    const [searched, setSearched] = useState(false)

    async function searchPlayers() {
        const url =  'https://www.thesportsdb.com/api/v1/json/123/searchplayers.php?p=' + name
        const response = await fetch(url)
        const data = await response.json()
        setPlayers(data.player || [])
        setSearched(true)
    }
    return (
        <div>
        <h1>Football Players</h1>
        <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Search player..."
        />
        <button onClick={searchPlayers}>Search</button>
        {searched && players.length === 0 && <p>No players found</p>}


        {players.map(player => (
        <div key={player.idPlayer} className="card">
     {player.strCutout && <img src={player.strCutout} width="150" />}
        <h3>{player.strPlayer}</h3>
        <p>{player.strTeam} - {player.strNationality}</p>
        <p>{player.strPosition}</p>
        </div>
        ))}
        </div>
    )
}

export default App