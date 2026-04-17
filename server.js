require('dotenv').config();
const express = require('express');
const pool    = require('./db');
const app     = express();
app.use(express.json());  // parse JSON bodies
app.use(express.static('public'));


app.get('/', (req, res) => {
    res.send('Achievement Tracker API is running 🚀');
  });

//GAMES------------------------------------------------------------------------------------------------

// GET /api/games — return ALL games

app.get('/api/games', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM games ORDER BY game_id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/:id/games - returns games by ID

app.get('/api/:id/games', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM games WHERE game_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/games/title

app.get('/api/:id/games/title', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT title FROM games WHERE game_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/games/developer

app.get('/api/:id/games/developer', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT developer FROM games WHERE game_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/games/platform

app.get('/api/:id/games/platform', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT platform FROM games WHERE game_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

//ACHIEVEMENTS------------------------------------------------------------------------------------------------

// GET /api/achievements — return ALL games

app.get('/api/achievements', async (req, res) => {
  try {
    const result = await pool.query(`
  SELECT 
    achievements.*,
    games.title AS game_title,
    players.name AS player_name,
    players.user_name
  FROM achievements
  JOIN games ON achievements.game_id = games.game_id
  LEFT JOIN players ON achievements.player_id = players.player_id
  ORDER BY achievements.game_id
`);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/:id/achievements - returns achievements by ID

app.get('/api/:id/achievements', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM achievements WHERE achievement_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Achievement not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/achievements/name

app.get('/api/:id/achievements/name', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT achievement_name FROM achievements WHERE achievement_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Achievement not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/achievements/difficulty

app.get('/api/:id/achievements/difficulty', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT difficulty FROM achievements WHERE achievement_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Achievement not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/achievements/date

app.get('/api/:id/achievements/date', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT completed_date FROM achievements WHERE achievement_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Achievement not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/achievements/image

app.get('/api/:id/achievements/image', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT icon_url1 FROM achievements WHERE achievement_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Achievement not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/achievements 

app.post('/api/achievements', async (req, res) => {
    try {
      const { game_id, achievement_name, difficulty, completed_date, icon_url1  } = req.body;
      if (!game_id|| !achievement_name) {
        return res.status(400).json({ error: 'Game ID and Name are required' });
      }
      const result = await pool.query(
        'INSERT INTO achievements ( game_id, achievement_name, difficulty, completed_date, icon_url1) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [game_id, achievement_name, difficulty, completed_date, icon_url1]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });

// DELETE /api/:id/achievements --------------------------------------

app.delete('/api/achievements/:id', async (req, res) => {
    const { id } = req.params;
  
    try {
      const result = await pool.query(
        'DELETE FROM achievements WHERE achievement_id=$1 RETURNING *',
        [id]
      );
  
      if (result.rows.length === 0)
        return res.status(404).json({ error: 'Not found' });
  
      res.status(204).send();
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PUT /api/:id/achievements
app.put('/api/:id/achievements', async (req, res) => {
    try {
      const { id } = req.params;
      const { player_id } = req.body;
      const result = await pool.query(
        'UPDATE achievements SET player_id=$1 WHERE achievement_id=$2 RETURNING *',
        [ player_id, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Achievement not found' });
      }
      res.status(200).json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to update achievement' });
    }
  });
  

//PLAYERS------------------------------------------------------------------------------------------------

// GET /api/players — return ALL players

app.get('/api/players', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM players ORDER BY player_id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/:id/players - returns players by ID

app.get('/api/:id/players', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM players WHERE player_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/players/username

app.get('/api/:id/players/username', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT user_name FROM players WHERE player_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/:id/players/name

app.get('/api/:id/players/name', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT name FROM players WHERE player_id = $1', [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

//POST /api/:id/players ------------------------------------------------------------------
app.post('/api/players', async (req, res) => {
    try {
      const { name, user_name  } = req.body;
      if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
      }
      if (!user_name || user_name.trim() === '') {
        return res.status(400).json({ error: 'user_name is required' });
      }
      const result = await pool.query(
        'INSERT INTO players ( name, user_name ) VALUES ($1, $2) RETURNING *',
        [ name, user_name ]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to create player' });
    }
  });

  // POST /api/assign-player
  
  app.post('/api/assign-player', async (req, res) => {
    try {
      const { achievement_id, player_id } = req.body;
  
      await pool.query(
        'UPDATE achievements SET player_id = $1 WHERE achievement_id = $2',
        [player_id, achievement_id]
      );
  
      res.json({ message: 'Player assigned' });
  
    } catch (err) {
      res.status(500).json({ error: 'Failed to assign player' });
    }
  });

// DELETE /api/players/:id

  app.delete('/api/players/:id', async (req, res) => {
    const { id } = req.params;
  
    const result = await pool.query(
      'DELETE FROM players WHERE player_id=$1 RETURNING *',
      [id]
    );
  
    if (result.rows.length === 0)
      return res.status(404).json({ error: 'Not found' });
  
    res.status(204).send();
  });

  app.get('/api/games/:id/poster', async (req, res) => {
    try {
      const { id } = req.params;
  
      const dbResult = await pool.query(
        'SELECT title, developer FROM games WHERE game_id = $1',
        [id]
      );
  
      if (dbResult.rows.length === 0) {
        return res.status(404).json({ error: 'Game not found' });
      }
  
      const game = dbResult.rows[0];
  
      const apiKey = process.env.API_KEY;
  
      const url = `https://api.rawg.io/api/games?key=${apiKey}&search=${encodeURIComponent(game.title)}`;
  
      const response = await fetch(url);
  
      if (!response.ok) {
        return res.status(500).json({ error: 'RAWG API request failed' });
      }
  
      const data = await response.json();
  
      const rawgGame = data.results[0];
  
      if (!rawgGame) {
        return res.status(404).json({ error: 'No match found in RAWG' });
      }
  
      res.json({
        title: game.title,
        poster: rawgGame.background_image,
        rating: rawgGame.rating,
        platforms: rawgGame.platforms?.map(p => p.platform.name)
      });
  
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to fetch RAWG data' });
    }
  });


app.listen(process.env.PORT || 3000, () => {
    console.log('API running on port 3000');
  });