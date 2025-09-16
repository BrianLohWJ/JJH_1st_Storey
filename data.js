var APP_DATA = {
  "scenes": [
    {
      "id": "0-reception-area",
      "name": "Reception Area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.01686146842593672,
        "pitch": 0.025788938528194194,
        "fov": 1.3145705460316273
      },
      "linkHotspots": [
        {
          "yaw": -2.232163152252282,
          "pitch": 0.10397278543418764,
          "rotation": 7.853981633974483,
          "target": "1-walkway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-walkway",
      "name": "Walkway",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.04809096468528651,
        "pitch": -0.040139558657443786,
        "fov": 1.3145705460316273
      },
      "linkHotspots": [
        {
          "yaw": 0.9591976749442743,
          "pitch": 0.03301872236598058,
          "rotation": 5.497787143782138,
          "target": "0-reception-area"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
