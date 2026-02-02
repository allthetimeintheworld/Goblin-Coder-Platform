import { BigOConcept } from '@/types';

// Big O complexity concepts for the learning section

export const BIG_O_CONCEPTS: BigOConcept[] = [
  {
    id: 'bigo1',
    title: 'Constant Time - O(1)',
    complexity: 'O(1)',
    description: 'An algorithm is said to run in constant time if it requires the same amount of time regardless of the input size.',
    examples: [
      {
        language: 'JAVASCRIPT',
        code: `// Accessing array element by index
function getFirstElement(arr) {
  return arr[0]; // O(1)
}

// Hash table lookup
function getValue(map, key) {
  return map.get(key); // O(1)
}`,
        explanation: 'These operations take the same time regardless of array or map size'
      }
    ],
    visualizations: [
      {
        type: 'graph',
        data: { type: 'constant', description: 'Flat line on time vs input size graph' }
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which operation is O(1)?',
        options: [
          'Searching an unsorted array',
          'Accessing an array element by index',
          'Sorting an array',
          'Finding the maximum in an array'
        ],
        correctAnswer: 1,
        explanation: 'Array access by index is direct and takes constant time'
      }
    ]
  },
  {
    id: 'bigo2',
    title: 'Linear Time - O(n)',
    complexity: 'O(n)',
    description: 'Linear time complexity means the running time increases linearly with the input size. If you double the input, the time doubles.',
    examples: [
      {
        language: 'JAVASCRIPT',
        code: `// Iterating through array
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) { // O(n)
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

// Linear search
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) { // O(n)
    if (arr[i] === target) return i;
  }
  return -1;
}`,
        explanation: 'We must check every element once, so time grows with input size'
      }
    ],
    visualizations: [
      {
        type: 'graph',
        data: { type: 'linear', description: 'Straight diagonal line on graph' }
      }
    ],
    quiz: [
      {
        id: 'q2',
        question: 'What is the time complexity of printing all elements in an array?',
        options: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 1,
        explanation: 'We visit each element once, making it O(n)'
      }
    ]
  },
  {
    id: 'bigo3',
    title: 'Logarithmic Time - O(log n)',
    complexity: 'O(log n)',
    description: 'Logarithmic complexity typically occurs when the problem space is halved in each step. Very efficient for large inputs.',
    examples: [
      {
        language: 'JAVASCRIPT',
        code: `// Binary search on sorted array
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
        explanation: 'We eliminate half the search space in each iteration'
      }
    ],
    visualizations: [
      {
        type: 'graph',
        data: { type: 'logarithmic', description: 'Curve that flattens as input grows' }
      }
    ],
    quiz: [
      {
        id: 'q3',
        question: 'Binary search has what time complexity?',
        options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
        correctAnswer: 2,
        explanation: 'Binary search divides the search space in half each time'
      }
    ]
  }
];

export function getBigOConceptById(id: string): BigOConcept | undefined {
  return BIG_O_CONCEPTS.find(c => c.id === id);
}

export function getAllBigOConcepts(): BigOConcept[] {
  return BIG_O_CONCEPTS;
}
