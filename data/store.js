export let exercises = [
  {
    id: '1',
    name: 'Plank Challenge',
    time: '5 min',
    level: 'Hard',
    image: 'https://images.pexels.com/photos/414029/pexels-photo-414029.jpeg',
    description: 'Hold plank position to build strong core.'
  },
  {
    id: '2',
    name: 'Mountain Climbers',
    time: '15 min',
    level: 'Middle',
    image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
    description: 'Full body cardio workout.'
  },
  {
    id: '3',
    name: 'Burpees Blast',
    time: '12 min',
    level: 'Hard',
    image: 'https://images.pexels.com/photos/3764011/pexels-photo-3764011.jpeg',
    description: 'High intensity fat burning exercise.'
  },
  {
    id: '4',
    name: 'Jump Rope',
    time: '10 min',
    level: 'Easy',
    image: 'https://images.pexels.com/photos/45056/pexels-photo-45056.jpeg',
    description: 'Simple cardio using rope.'
  },
  {
  id: '5',
  name: 'Push Ups',
  time: '10 min',
  level: 'Middle',
  image: 'https://images.pexels.com/photos/416778/pexels-photo-416778.jpeg',
  description: 'Build upper body strength.'
},
{
  id: '6',
  name: 'Squats',
  time: '8 min',
  level: 'Easy',
  image: 'https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg',
  description: 'Strengthen legs and glutes.'
},
{
  id: '7',
  name: 'Jumping Jacks',
  time: '6 min',
  level: 'Easy',
  image: 'https://images.pexels.com/photos/3764012/pexels-photo-3764012.jpeg',
  description: 'Warm-up cardio exercise.'
}
  
];



export const addExercise = (newEx) => {
  exercises.push(newEx);
};