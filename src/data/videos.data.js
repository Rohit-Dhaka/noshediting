// ==========================================
// KANIKA SHARMA
// ==========================================

const KanikaSharma1 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795242674/KanikaSharma1_1.mp4";
const KanikaSharma2 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795242749/KanikaSharma2_1.mp4";
const KanikaSharma3 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795242965/KanikaSharma3_1.mp4";
const KanikaSharma4 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795240912/KanikaSharma4.mp4";
const KanikaSharma5 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241048/KanikaSharma5.mp4";

// ==========================================
// BHAVYA SHARMA
// ==========================================

const bhavyasharma1 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241083/bhavyasharma1.mov";
const bhavyasharma2 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241051/bhavyasharma2.mov";
const bhavyasharma3 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795243761/bhavyasharma3_1.mp4";
const bhavyasharma4 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795243857/bhavyasharma4_1.mp4";
const bhavyasharma5 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241092/bhavyasharma5.mov";

// ==========================================
// DEEPA VISKRAMA
// ==========================================

const deepaviskrama1 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795245679/deepaviskrama1_2.mp4";
const deepaviskrama2 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795244188/deepaviskrama2_1.mp4";
const deepaviskrama3 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795246998/deepaviskrama3_1.mp4";
const deepaviskrama4 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795247043/deepaviskrama4_1.mp4";
const deepaviskrama5 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795244591/deepaviskrama5_1.mp4";

// ==========================================
// FIZA
// ==========================================

const fiza1 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241015/fiza1.mp4";
const fiza2 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241026/fiza2.mp4";
const fiza3 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795240711/fiza3.mp4";
const fiza4 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795240741/fiza4.mp4";
const fiza5 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795240805/fiza5.mp4";

// ==========================================
// SALONI
// ==========================================

const saloni1 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795240871/saloni1.mp4";
const saloni2 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241041/saloni2.mp4";
const saloni3 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241038/saloni3.mp4";
const saloni4 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241032/saloni4.mp4";
const saloni5 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795243516/saloni5_1.mp4";

// ==========================================
// ISHWARIYA
// ==========================================

const ishwariya1 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795240902/Ishwariya1.mp4";
const ishwariya2 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241094/Ishwariya2.mp4";
const ishwariya3 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241008/Ishwariya3.mp4";
const ishwariya4 =
  "https://res.cloudinary.com/dtuwcxxxu/video/upload/v1795241019/Ishwariya4.mp4";

// ==========================================
// CREATOR-WISE VIDEO COLLECTION
// ==========================================

const creatorVideos = [
  {
    creator: "Kanika Sharma",
    videos: [
      KanikaSharma1,
      KanikaSharma2,
      KanikaSharma3,
      KanikaSharma4,
      KanikaSharma5,
    ],
  },
  {
    creator: "Bhavya Sharma",
    videos: [
      bhavyasharma1,
      bhavyasharma2,
      bhavyasharma3,
      bhavyasharma4,
      bhavyasharma5,
    ],
  },
  {
    creator: "Deepa Viskrama",
    videos: [
      deepaviskrama1,
      deepaviskrama2,
      deepaviskrama3,
      deepaviskrama4,
      deepaviskrama5,
    ],
  },
  {
    creator: "Fiza",
    videos: [fiza1, fiza2, fiza3, fiza4, fiza5],
  },
  {
    creator: "Saloni",
    videos: [saloni1, saloni2, saloni3, saloni4, saloni5],
  },
  {
    creator: "Ishwariya",
    videos: [ishwariya1, ishwariya2, ishwariya3, ishwariya4],
  },
];

// ==========================================
// GENERATE ALL VIDEOS WITH STABLE IDS
// ==========================================

const allVideos = creatorVideos.flatMap((creatorData, creatorIndex) =>
  creatorData.videos.map((video, videoIndex) => {
    const id =
      creatorVideos
        .slice(0, creatorIndex)
        .reduce((total, item) => total + item.videos.length, 0) +
      videoIndex +
      1;

    return {
      id,
      number: String(id).padStart(2, "0"),

      title: creatorData.creator.toUpperCase(),
      creator: creatorData.creator,

      category: "Cinematic Editing",
      video,

      duration: "00:30",
      platform: "Instagram",
      aspectRatio: "9:16",

      tags: ["Creative", "Cinematic", "Visual Storytelling"],

      status: "published",
    };
  })
);

// ==========================================
// RANDOM SHUFFLE
// ==========================================

const shuffleVideos = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i],
    ];
  }

  return shuffled;
};

// ==========================================
// MIX CREATORS RANDOMLY
// Avoid consecutive videos from the same creator
// ==========================================

const mixCreatorsRandomly = (videos) => {
  const groups = {};

  videos.forEach((video) => {
    if (!groups[video.creator]) {
      groups[video.creator] = [];
    }

    groups[video.creator].push(video);
  });

  Object.values(groups).forEach((group) => {
    groups[group] = shuffleVideos(group);
  });

  const result = [];
  let previousCreator = null;

  while (result.length < videos.length) {
    const availableCreators = Object.keys(groups).filter(
      (creator) =>
        groups[creator].length > 0 && creator !== previousCreator
    );

    // If no other creator is available, allow the same creator
    const creators =
      availableCreators.length > 0
        ? availableCreators
        : Object.keys(groups).filter(
            (creator) => groups[creator].length > 0
          );

    const randomCreator =
      creators[Math.floor(Math.random() * creators.length)];

    const randomGroup = groups[randomCreator];

    const randomIndex = Math.floor(Math.random() * randomGroup.length);

    const [selectedVideo] = randomGroup.splice(randomIndex, 1);

    result.push(selectedVideo);
    previousCreator = randomCreator;
  }

  return result;
};

// ==========================================
// FINAL RANDOM VIDEO EXPORT
// ==========================================

export const videos = mixCreatorsRandomly(allVideos);