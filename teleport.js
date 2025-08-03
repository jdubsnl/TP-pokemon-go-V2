const fetch = require('node-fetch');

const startPayload = {
  Info: { Action: "UserMove" },
  Data: {
    Latitude: "40.800487404",
    Longitude: "-73.9582662304",
    DoTeleport: "true",
    Name: "Custom Coords"
  },
  accountToken: "138640e86d71e6a56eee3e068d7cde724799ddc0bff2678613a2de75e5b2bddf"
};

const endPayload = {
  Info: { Action: "UserMove" },
  Data: {
    Latitude: "40.7690166",
    Longitude: "-73.981",
    DoTeleport: "true",
    Name: "Custom Coords"
  },
  accountToken: "138640e86d71e6a56eee3e068d7cde724799ddc0bff2678613a2de75e5b2bddf"
};

async function moveTo(payload) {
  const response = await fetch('https://api-v3.sx-pokego.xyz/ownspots', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    console.error('MoveTo failed:', await response.text());
  } else {
    console.log(`Moved to ${payload.Data.Latitude}, ${payload.Data.Longitude}`);
  }
}

async function routebug() {
  while (true) {
    await moveTo(startPayload);
    await new Promise(r => setTimeout(r, 1250));
    await moveTo(endPayload);
    await new Promise(r => setTimeout(r, 1250));
  }
}

routebug();
