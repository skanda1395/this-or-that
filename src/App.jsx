// React Tinder-style swipe cards with Framer Motion + Material UI

import React, { useState } from "react";
import { Card, CardContent, CardMedia, Typography, IconButton, Box, Paper, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { motion, useMotionValue } from "framer-motion";

const questions = [
  "Dark mode / Light mode",
  "Coffee / Tea",
  "Minimalist desktop / 15 open windows",
  "Deliver fast / Deliver perfect",
  "Plan everything / Spontaneous",
  "Mountain vacation / Beach vacation",
  "Social gathering / Chill at home",
  "Movies / Web series",
  "Dogs / Cats",
  "Spend on experiences / Spend on things",
  "CTR benne dosa / Vidyarthi Bhavan dosa",
  "Metro / BMTC Volvo",
  "Stay in Bengaluru forever / Move to a quieter city",
  "Non-natives coming to Bengaluru should learn Kannada over time — Agree / Disagree",
  "Passionate arguments / Calm discussions"
];

// Static image set – better reliability than unsplash random
const images = [
  "https://images.pexels.com/photos/7130562/pexels-photo-7130562.jpeg", // Dark vs light
  "https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg", // Coffee / tea
  "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg", // Desktop
  "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg", // Deliver
  "https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg", // Plan
  "https://images.pexels.com/photos/460213/pexels-photo-460213.jpeg", // Mountain
  "https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg", // Social
  "https://images.pexels.com/photos/826349/pexels-photo-826349.jpeg", // Movies
  "https://images.pexels.com/photos/4587995/pexels-photo-4587995.jpeg", // Dogs cats
  "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg", // Spend
  "https://images.pexels.com/photos/3769697/pexels-photo-3769697.jpeg", // CTR dosa
  "https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg", // Metro
  "https://images.pexels.com/photos/2406395/pexels-photo-2406395.jpeg", // Stay blr
  "https://images.pexels.com/photos/3759657/pexels-photo-3759657.jpeg", // Kannada
  "https://images.pexels.com/photos/995325/pexels-photo-995325.jpeg"  // Arguments
];

export default function App() {
  const [index, setIndex] = useState(0);
  const dragX = useMotionValue(0);

  const handleSwipe = (direction) => {
    if (index < questions.length - 1) setIndex(index + 1);
  };

  // End screen
  if (index >= questions.length) {
    return (
      <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", background: "linear-gradient(135deg, #6C63FF, #A06BFE)" }}>
        <Paper elevation={6} sx={{ p: 4, borderRadius: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Your turn to ask me questions 😄
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            I'm ready. Ask your best 'This or That'!
          </Typography>
          <Button variant="contained" onClick={() => setIndex(0)}>Restart</Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "linear-gradient(135deg, #6C63FF, #A06BFE)" }}>
      <Paper elevation={10} sx={{ width: 380, borderRadius: 4, overflow: "hidden" }}>
        <motion.div
          drag="x"
          style={{ x: dragX }}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(event, info) => {
            if (info.offset.x > 120) handleSwipe("right");
            else if (info.offset.x < -120) handleSwipe("left");
          }}
        >
          <Card sx={{ p: 2 }}>
            <CardMedia
              component="img"
              height="260"
              image={images[index]}
              alt="Swipe"
              sx={{ borderRadius: 3, objectFit: "cover" }}
            />

            <CardContent>
              <Typography variant="h6" align="center" sx={{ fontWeight: 700 }}>
                {questions[index]}
              </Typography>
            </CardContent>

            <Box sx={{ display: "flex", justifyContent: "space-between", px: 2, pb: 1 }}>
              <IconButton color="error" onClick={() => handleSwipe("left")} sx={{ width: 60, height: 60 }}>
                <CloseIcon sx={{ fontSize: 30 }} />
              </IconButton>

              <IconButton color="success" onClick={() => handleSwipe("right")} sx={{ width: 60, height: 60 }}>
                <FavoriteIcon sx={{ fontSize: 30 }} />
              </IconButton>
            </Box>
          </Card>
        </motion.div>
      </Paper>
    </Box>
  );
}
