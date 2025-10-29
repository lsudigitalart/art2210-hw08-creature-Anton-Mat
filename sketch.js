const container = document.getElementById('creature-container');

// Parts arrays
const parts = {
  bodies: ['MonsterParts/Body1.png', 'MonsterParts/Body2.png', 'MonsterParts/Body3.png'],
  eyes: ['MonsterParts/Eyes1.png', 'MonsterParts/Eyes2.png', 'MonsterParts/Eyes3.png'],
  ears: ['MonsterParts/Ears1.png', 'MonsterParts/Ears2.png'],
  antlers: ['MonsterParts/Antlers1.png', 'MonsterParts/Antlers2.png'],
  arms: ['MonsterParts/Arms1.png', 'MonsterParts/Arms2.png'],
  legs: ['MonsterParts/Legs1.png', 'MonsterParts/Legs2.png'],
  noses: ['MonsterParts/Nose1.png', 'MonsterParts/Nose2.png']
};
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateCreature() {
  container.innerHTML = '';

  const creature = document.createElement('div');
  creature.className = 'creature';

  // BODY
  const body = document.createElement('img');
  body.src = pickRandom(parts.bodies);
  body.style.width = '80%';  // body fills most of container
  body.style.height = '70';
  body.style.top = '20%';
  body.style.left = '10%';
  creature.appendChild(body);

  // EYES
  const eyes = document.createElement('img');
  eyes.src = pickRandom(parts.eyes);
  eyes.style.width = '25%';
  eyes.style.height = 'auto';
  eyes.style.top = '30%';
  eyes.style.left = '37%';
  creature.appendChild(eyes);

  // NOSE
  const nose = document.createElement('img');
  nose.src = pickRandom(parts.noses);
  nose.style.width = '15%';
  nose.style.top = '50%';
  nose.style.left = '42%';
  nose.style.height = '10%';
  creature.appendChild(nose);

  // EARS
  const ears = document.createElement('img');
  ears.src = pickRandom(parts.ears);
  ears.style.width = '80%';
  ears.style.top = '15%';
  ears.style.left = '10%';
  ears.style.height= '30%';
  creature.appendChild(ears);

  // ANTLERS
  const antlers = document.createElement('img');
  antlers.src = pickRandom(parts.antlers);
  antlers.style.width = '30%';
  antlers.style.top = '0%';
  antlers.style.left = '35%';
  antlers.style.height = '25%';
  creature.appendChild(antlers);

  // ARMS
  const arms = document.createElement('img');
  arms.src = pickRandom(parts.arms);
  arms.style.width = '60%';
  arms.style.top = '55%';
  arms.style.left = '20%';
  creature.appendChild(arms);

  // LEGS
  const legs = document.createElement('img');
  legs.src = pickRandom(parts.legs);
  legs.style.width = '25%';
  legs.style.top = '120%';
  legs.style.left = '40%';
  legs.style.height = '30%';
  creature.appendChild(legs);

  container.appendChild(creature);
}

document.getElementById('generate-btn').addEventListener('click', generateCreature);
generateCreature();