// Virtual Coaching - Embedded YouTube Videos
function updateWorkoutVideo() {
  const videoSelect = document.getElementById("workout-type");
  const videoFrame = document.getElementById("workout-video");
  videoFrame.src = videoSelect.value;
}
