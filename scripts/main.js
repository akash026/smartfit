// Main script to load all feature-specific scripts dynamically

document.addEventListener("DOMContentLoaded", function() {
  const scripts = [
      "scripts/aiWorkout.js",
      "scripts/gymFinder.js",
      "scripts/virtualCoach.js",
      "scripts/ecoWorkouts.js"
  ];
  
  scripts.forEach(script => {
      let scriptTag = document.createElement("script");
      scriptTag.src = script;
      document.body.appendChild(scriptTag);
  });
});
