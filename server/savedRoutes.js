const express = require("express");
const router = express.Router();
const pool = require("./db"); // Using your existing db connection

// 1. Save a news article (POST /api/saved-news)
router.post('/', async (req, res) => {
  try {
    const { userId, articleUrl, title, imageUrl } = req.body;
    
    const newSave = await pool.query(
      `INSERT INTO saved_news (user_id, article_url, title, image_url) 
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [userId, articleUrl, title, imageUrl]
    );
    res.json(newSave.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error (Might already be saved)");
  }
});

// 2. Unsave a news article (DELETE /api/saved-news)
router.delete('/', async (req, res) => {
  try {
    const { userId, articleUrl } = req.body;
    
    await pool.query(
      "DELETE FROM saved_news WHERE user_id = $1 AND article_url = $2",
      [userId, articleUrl]
    );
    res.json({ message: "Article removed from saved list" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 3. Get all saved news for a user (GET /api/saved-news/:userId)
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const savedArticles = await pool.query(
      "SELECT * FROM saved_news WHERE user_id = $1 ORDER BY saved_at DESC",
      [userId]
    );
    
    res.json(savedArticles.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

module.exports = router;