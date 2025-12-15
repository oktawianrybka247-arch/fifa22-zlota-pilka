import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BallonDorPro() {
  const [matches, setMatches] = useState([]);
  const [form, setForm] = useState({
    goals: "",
    assists: "",
    rating: "",
    minutes: "",
    note: "",
    injury: false,
  });
  const [position, setPosition] = useState("ST");
  const [trophies, setTrophies] = useState({
    league: false,
    cup: false,
    ucl: false,
  });

  const addMatch = () => {
    setMatches([...matches, { ...form }]);
    setForm({
      goals: "",
      assists: "",
      rating: "",
      minutes: "",
      note: "",
      injury: false,
    });
  };

  const totals = matches.reduce(
    (acc, m) => ({
      goals: acc.goals + Number(m.goals || 0),
      assists: acc.assists + Number(m.assists || 0),
      rating: acc.rating + Number(m.rating || 0),
      minutes: acc.minutes + Number(m.minutes || 0),
      injuries: acc.injuries + (m.injury ? 1 : 0),
    }),
    { goals: 0, assists: 0, rating: 0, minutes: 0, injuries: 0 }
  );

  const avgRating = matches.length
    ? (totals.rating / matches.length).toFixed(2)
    : 0;
  const minuteRatio = matches.length
    ? totals.minutes / (matches.length * 90)
    : 0;

  const ballonScore = () => {
    let score = 0;

    if (avgRating >= 9.2) score += 40;
    else if (avgRating >= 9.0) score += 35;
    else if (avgRating >= 8.8) score += 25;

    if (totals.goals >= 60) score += 20;
    else if (totals.goals >= 50) score += 15;

    const assistReq = position === "ST" ? 20 : 15;
    if (totals.assists >= assistReq) score += 20;
    else if (totals.assists >= assistReq - 5) score += 10;

    if (minuteRatio >= 0.95) score += 15;
    else if (minuteRatio >= 0.9) score += 10;

    if (trophies.league) score += 10;
    if (trophies.ucl) score += 15;
    if (trophies.cup) score += 5;

    score -= totals.injuries * 5;

    return Math.max(0, Math.min(score, 100));
  };

  const verdict = () => {
    const s = ballonScore();
    if (s >= 85) return "🏆 PEWNA ZŁOTA PIŁKA";
    if (s >= 70) return "🔥 JESTEŚ NA KURSIE";
    if (s >= 50) return "⚠️ POTRZEBA LEPSZYCH MECZÓW";
    return "❌ POZA WYŚCIGIEM";
  };

  return (
    <div style={{ padding: 24, maxWidth: 800, margin: "auto" }}>
      <h1>⚽ FIFA 22 – Złota Piłka PRO</h1>

      <div>
        <label>Pozycja: </label>
        <select value={position} onChange={(e) => setPosition(e.target.value)}>
          <option>ST</option>
          <option>CF</option>
          <option>CAM</option>
          <option>RW</option>
          <option>LW</option>
        </select>
      </div>

      <hr />

      <div>
        <h3>Trofea</h3>
        <label>
          <input
            type="checkbox"
            onChange={(e) =>
              setTrophies({ ...trophies, league: e.target.checked })
            }
          />
          Liga
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            onChange={(e) =>
              setTrophies({ ...trophies, cup: e.target.checked })
            }
          />
          Puchar
        </label>
        <br />
        <label>
          <input
            type="checkbox"
            onChange={(e) =>
              setTrophies({ ...trophies, ucl: e.target.checked })
            }
          />
          Liga Mistrzów
        </label>
      </div>

      <hr />

      <h3>Dodaj mecz</h3>
      <input placeholder="Gole" onChange={(e) => setForm({ ...form, goals: e.target.value })} />
      <br />
      <input placeholder="Asysty" onChange={(e) => setForm({ ...form, assists: e.target.value })} />
      <br />
      <input placeholder="Ocena meczu" onChange={(e) => setForm({ ...form, rating: e.target.value })} />
      <br />
      <input placeholder="Minuty" onChange={(e) => setForm({ ...form, minutes: e.target.value })} />
      <br />
      <label>
        <input
          type="checkbox"
          onChange={(e) => setForm({ ...form, injury: e.target.checked })}
        />
        Kontuzja
      </label>
      <br />
      <button onClick={addMatch}>Dodaj</button>

      <hr />

      <h3>Podsumowanie</h3>
      <p>Gole: {totals.goals}</p>
      <p>Asysty: {totals.assists}</p>
      <p>Średnia ocena: {avgRating}</p>
      <p>% minut: {(minuteRatio * 100).toFixed(1)}%</p>
      <p>Kontuzje: {totals.injuries}</p>
      <h2>Szansa: {ballonScore()}%</h2>
      <h2>{verdict()}</h2>
    </div>
  );
}
