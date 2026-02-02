import { Problem } from '@/types';

// Problems from Modern Coding Interviews

export const INITIAL_PROBLEMS: Problem[] = [
  {
    id: '1',
    title: 'Is Unique',
    slug: 'is-unique',
    difficulty: 'EASY',
    category: 'Arrays and Strings',
    description: `Implement an algorithm to determine if a string has all unique characters.

**Follow-up:** What if you cannot use additional data structures?`,
    examples: [
      {
        input: '"hello"',
        output: 'false',
        explanation: 'The letter "l" appears twice'
      },
      {
        input: '"world"',
        output: 'true',
        explanation: 'All characters are unique'
      }
    ],
    constraints: [
      'String length is between 0 and 128',
      'String contains only ASCII characters'
    ],
    hints: [
      { order: 1, content: 'Try using a hash table to track which characters you have seen.' },
      { order: 2, content: 'Can you solve it in O(n) time? What about O(1) space?' },
      { order: 3, content: 'Could you use a bit vector to reduce space usage?' }
    ],
    testCases: [
      { id: '1', input: '""', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '"a"', expectedOutput: 'true', isHidden: false },
      { id: '3', input: '"abc"', expectedOutput: 'true', isHidden: false },
      { id: '4', input: '"aab"', expectedOutput: 'false', isHidden: false },
      { id: '5', input: '"abcdefghijklmnopqrstuvwxyz"', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '"programming"', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    id: '2',
    title: 'Check Permutation',
    slug: 'check-permutation',
    difficulty: 'EASY',
    category: 'Arrays and Strings',
    description: `Given two strings, write a method to decide if one is a permutation of the other.

A permutation means the strings contain the same characters in different orders.`,
    examples: [
      {
        input: 's1 = "abc", s2 = "bca"',
        output: 'true',
        explanation: 'Both strings contain the same characters'
      },
      {
        input: 's1 = "abc", s2 = "def"',
        output: 'false',
        explanation: 'Strings contain different characters'
      }
    ],
    constraints: [
      'Both strings contain only ASCII characters',
      'Comparison is case-sensitive'
    ],
    hints: [
      { order: 1, content: 'If two strings are permutations, they should have the same characters but in different orders.' },
      { order: 2, content: 'Can you think of sorting the strings?' },
      { order: 3, content: 'What about using a character count? Count how many times each character appears.' }
    ],
    testCases: [
      { id: '1', input: '"", ""', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '"abc", "cba"', expectedOutput: 'true', isHidden: false },
      { id: '3', input: '"abc", "def"', expectedOutput: 'false', isHidden: false },
      { id: '4', input: '"aab", "aba"', expectedOutput: 'true', isHidden: false },
      { id: '5', input: '"listen", "silent"', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '"hello", "world"', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    id: '3',
    title: 'URLify',
    slug: 'urlify',
    difficulty: 'MEDIUM',
    category: 'Arrays and Strings',
    description: `Write a method to replace all spaces in a string with '%20'.

You may assume that the string has sufficient space at the end to hold the additional characters, and that you are given the "true" length of the string.`,
    examples: [
      {
        input: 's = "Mr John Smith    ", length = 13',
        output: '"Mr%20John%20Smith"',
        explanation: 'Replace each space with %20'
      },
      {
        input: 's = "Hello World  ", length = 11',
        output: '"Hello%20World"',
        explanation: 'Two spaces in the string are replaced'
      }
    ],
    constraints: [
      'The string contains sufficient space at the end',
      'Use the character array approach if using Java',
      'Try to solve in-place with O(1) extra space'
    ],
    hints: [
      { order: 1, content: 'A common approach is to count the spaces first to determine the final length.' },
      { order: 2, content: 'Can you work backwards from the end of the string?' },
      { order: 3, content: 'Working backwards allows you to avoid overwriting characters that you have not yet processed.' }
    ],
    testCases: [
      { id: '1', input: '"", 0', expectedOutput: '""', isHidden: false },
      { id: '2', input: '"a", 1', expectedOutput: '"a"', isHidden: false },
      { id: '3', input: '"a b  ", 3', expectedOutput: '"a%20b"', isHidden: false },
      { id: '4', input: '"Mr John Smith    ", 13', expectedOutput: '"Mr%20John%20Smith"', isHidden: false },
      { id: '5', input: '"  spaces  ", 8', expectedOutput: '"%20%20spaces"', isHidden: true },
      { id: '6', input: '"multiple   spaces    ", 17', expectedOutput: '"multiple%20%20%20spaces"', isHidden: true }
    ]
  },
  
  // Chapter 1: Arrays and Strings (continued)
  {
    id: '4',
    title: 'Palindrome Permutation',
    slug: 'palindrome-permutation',
    difficulty: 'EASY',
    category: 'Arrays and Strings',
    description: `Given a string, write a function to check if it is a permutation of a palindrome.

A palindrome is a word or phrase that reads the same forwards and backwards. A permutation is a rearrangement of letters.

The palindrome does not need to be limited to just dictionary words. You can ignore casing and non-letter characters.`,
    examples: [
      {
        input: '"Tact Coa"',
        output: 'true',
        explanation: 'Permutations: "taco cat", "atco cta", etc.'
      },
      {
        input: '"hello"',
        output: 'false',
        explanation: 'No permutation of "hello" is a palindrome'
      }
    ],
    constraints: [
      'Input string contains only ASCII characters',
      'Case-insensitive comparison',
      'Ignore non-letter characters'
    ],
    hints: [
      { order: 1, content: 'What properties does a palindrome have? Think about character counts.' },
      { order: 2, content: 'A palindrome can have at most one character with an odd count.' },
      { order: 3, content: 'Can you use a hash table or bit vector to track character counts?' }
    ],
    testCases: [
      { id: '1', input: '"Tact Coa"', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '"hello"', expectedOutput: 'false', isHidden: false },
      { id: '3', input: '"aab"', expectedOutput: 'true', isHidden: false },
      { id: '4', input: '"abc"', expectedOutput: 'false', isHidden: false },
      { id: '5', input: '"A man a plan a canal Panama"', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '""', expectedOutput: 'true', isHidden: true }
    ]
  },
  {
    id: '5',
    title: 'One Away',
    slug: 'one-away',
    difficulty: 'MEDIUM',
    category: 'Arrays and Strings',
    description: `There are three types of edits that can be performed on strings: insert a character, remove a character, or replace a character.

Given two strings, write a function to check if they are one edit (or zero edits) away.`,
    examples: [
      {
        input: '"pale", "ple"',
        output: 'true',
        explanation: 'Remove "a" from pale'
      },
      {
        input: '"pales", "pale"',
        output: 'true',
        explanation: 'Remove "s" from pales'
      },
      {
        input: '"pale", "bale"',
        output: 'true',
        explanation: 'Replace "p" with "b"'
      },
      {
        input: '"pale", "bake"',
        output: 'false',
        explanation: 'Two characters different'
      }
    ],
    constraints: [
      'Strings contain only lowercase letters',
      'Strings can be empty'
    ],
    hints: [
      { order: 1, content: 'Consider the lengths of the two strings. What does the length difference tell you?' },
      { order: 2, content: 'If lengths differ by more than 1, they cannot be one edit away.' },
      { order: 3, content: 'For same length strings, check for exactly one character difference. For different lengths, check for one insertion/deletion.' }
    ],
    testCases: [
      { id: '1', input: '"pale", "ple"', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '"pales", "pale"', expectedOutput: 'true', isHidden: false },
      { id: '3', input: '"pale", "bale"', expectedOutput: 'true', isHidden: false },
      { id: '4', input: '"pale", "bake"', expectedOutput: 'false', isHidden: false },
      { id: '5', input: '"", "a"', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '"abc", "abc"', expectedOutput: 'true', isHidden: true }
    ]
  },
  {
    id: '6',
    title: 'String Compression',
    slug: 'string-compression',
    difficulty: 'EASY',
    category: 'Arrays and Strings',
    description: `Implement a method to perform basic string compression using the counts of repeated characters.

For example, the string "aabcccccaaa" would become "a2b1c5a3".

If the "compressed" string would not become smaller than the original string, your method should return the original string.

You can assume the string has only uppercase and lowercase letters (a-z).`,
    examples: [
      {
        input: '"aabcccccaaa"',
        output: '"a2b1c5a3"',
        explanation: 'Compressed form is shorter'
      },
      {
        input: '"abc"',
        output: '"abc"',
        explanation: '"a1b1c1" is longer than "abc"'
      }
    ],
    constraints: [
      'String contains only uppercase and lowercase letters',
      'Return original if compressed is not shorter'
    ],
    hints: [
      { order: 1, content: 'Use StringBuilder or string concatenation to build the compressed string.' },
      { order: 2, content: 'Track the count of consecutive characters as you iterate.' },
      { order: 3, content: 'Compare final lengths before returning.' }
    ],
    testCases: [
      { id: '1', input: '"aabcccccaaa"', expectedOutput: '"a2b1c5a3"', isHidden: false },
      { id: '2', input: '"abc"', expectedOutput: '"abc"', isHidden: false },
      { id: '3', input: '"aaa"', expectedOutput: '"a3"', isHidden: false },
      { id: '4', input: '""', expectedOutput: '""', isHidden: false },
      { id: '5', input: '"aabbcc"', expectedOutput: '"aabbcc"', isHidden: true },
      { id: '6', input: '"aaaaaaaaaa"', expectedOutput: '"a10"', isHidden: true }
    ]
  },
  {
    id: '7',
    title: 'Rotate Matrix',
    slug: 'rotate-matrix',
    difficulty: 'MEDIUM',
    category: 'Arrays and Strings',
    description: `Given an image represented by an NxN matrix, where each pixel in the image is represented by an integer, write a method to rotate the image by 90 degrees clockwise.

Can you do this in place?`,
    examples: [
      {
        input: '[[1,2],[3,4]]',
        output: '[[3,1],[4,2]]',
        explanation: '2x2 matrix rotated 90° clockwise'
      },
      {
        input: '[[1,2,3],[4,5,6],[7,8,9]]',
        output: '[[7,4,1],[8,5,2],[9,6,3]]',
        explanation: '3x3 matrix rotated 90° clockwise'
      }
    ],
    constraints: [
      'Matrix is NxN (square)',
      'Try to do it in place with O(1) extra space'
    ],
    hints: [
      { order: 1, content: 'Try thinking about it layer by layer. Can you rotate the outer layer?' },
      { order: 2, content: 'For each layer, you need to perform a four-way swap.' },
      { order: 3, content: 'Alternatively, transpose the matrix and then reverse each row.' }
    ],
    testCases: [
      { id: '1', input: '[[1]]', expectedOutput: '[[1]]', isHidden: false },
      { id: '2', input: '[[1,2],[3,4]]', expectedOutput: '[[3,1],[4,2]]', isHidden: false },
      { id: '3', input: '[[1,2,3],[4,5,6],[7,8,9]]', expectedOutput: '[[7,4,1],[8,5,2],[9,6,3]]', isHidden: false },
      { id: '4', input: '[[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]]', expectedOutput: '[[13,9,5,1],[14,10,6,2],[15,11,7,3],[16,12,8,4]]', isHidden: true },
      { id: '5', input: '[[]]', expectedOutput: '[[]]', isHidden: true },
      { id: '6', input: '[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]', expectedOutput: '[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]', isHidden: true }
    ]
  },
  {
    id: '8',
    title: 'Zero Matrix',
    slug: 'zero-matrix',
    difficulty: 'MEDIUM',
    category: 'Arrays and Strings',
    description: `Write an algorithm such that if an element in an MxN matrix is 0, its entire row and column are set to 0.`,
    examples: [
      {
        input: '[[1,1,1],[1,0,1],[1,1,1]]',
        output: '[[1,0,1],[0,0,0],[1,0,1]]',
        explanation: 'The element at [1][1] is 0, so row 1 and column 1 become all zeros'
      },
      {
        input: '[[0,1,2,0],[3,4,5,2],[1,3,1,5]]',
        output: '[[0,0,0,0],[0,4,5,0],[0,3,1,0]]',
        explanation: 'Zeros at [0][0] and [0][3] zero out row 0, column 0, and column 3'
      }
    ],
    constraints: [
      'Matrix can be any MxN size',
      'Try to use O(1) additional space'
    ],
    hints: [
      { order: 1, content: 'If you just immediately set rows and columns to zero, you might lose track of where the original zeros were.' },
      { order: 2, content: 'First pass: find all zeros and store their positions. Second pass: zero out rows and columns.' },
      { order: 3, content: 'Can you use the first row and column to store which rows/columns need to be zeroed?' }
    ],
    testCases: [
      { id: '1', input: '[[1,1,1],[1,0,1],[1,1,1]]', expectedOutput: '[[1,0,1],[0,0,0],[1,0,1]]', isHidden: false },
      { id: '2', input: '[[0,1,2,0],[3,4,5,2],[1,3,1,5]]', expectedOutput: '[[0,0,0,0],[0,4,5,0],[0,3,1,0]]', isHidden: false },
      { id: '3', input: '[[1,2,3],[4,5,6]]', expectedOutput: '[[1,2,3],[4,5,6]]', isHidden: false },
      { id: '4', input: '[[0]]', expectedOutput: '[[0]]', isHidden: true },
      { id: '5', input: '[[1,0],[0,1]]', expectedOutput: '[[0,0],[0,0]]', isHidden: true },
      { id: '6', input: '[[1,2,3,4],[5,0,7,8],[9,10,11,12],[13,14,15,0]]', expectedOutput: '[[1,0,3,0],[0,0,0,0],[9,0,11,0],[0,0,0,0]]', isHidden: true }
    ]
  },
  {
    id: '9',
    title: 'String Rotation',
    slug: 'string-rotation',
    difficulty: 'EASY',
    category: 'Arrays and Strings',
    description: `Assume you have a method isSubstring which checks if one word is a substring of another.

Given two strings, s1 and s2, write code to check if s2 is a rotation of s1 using only one call to isSubstring.

Example: "waterbottle" is a rotation of "erbottlewat".`,
    examples: [
      {
        input: 's1 = "waterbottle", s2 = "erbottlewat"',
        output: 'true',
        explanation: 's2 is s1 rotated by 3 positions'
      },
      {
        input: 's1 = "hello", s2 = "lohel"',
        output: 'true',
        explanation: 's2 is s1 rotated by 2 positions'
      },
      {
        input: 's1 = "hello", s2 = "world"',
        output: 'false',
        explanation: 'Different characters'
      }
    ],
    constraints: [
      'Use only one call to isSubstring',
      'Strings contain only ASCII characters'
    ],
    hints: [
      { order: 1, content: 'If s2 is a rotation of s1, then s2 will always be a substring of s1+s1.' },
      { order: 2, content: 'For example, "erbottlewat" is in "waterbottlewaterbottle".' },
      { order: 3, content: 'First check if the lengths are equal, then check if s2 is a substring of s1+s1.' }
    ],
    testCases: [
      { id: '1', input: '"waterbottle", "erbottlewat"', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '"hello", "lohel"', expectedOutput: 'true', isHidden: false },
      { id: '3', input: '"hello", "world"', expectedOutput: 'false', isHidden: false },
      { id: '4', input: '"", ""', expectedOutput: 'true', isHidden: false },
      { id: '5', input: '"abc", "cab"', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '"abc", "acb"', expectedOutput: 'false', isHidden: true }
    ]
  },

  // Chapter 2: Linked Lists
  {
    id: '10',
    title: 'Remove Dups',
    slug: 'remove-dups',
    difficulty: 'EASY',
    category: 'Linked Lists',
    description: `Write code to remove duplicates from an unsorted linked list.

**Follow-up:** How would you solve this problem if a temporary buffer is not allowed?`,
    examples: [
      {
        input: '1 -> 2 -> 3 -> 2 -> 1',
        output: '1 -> 2 -> 3',
        explanation: 'Removed duplicate 2 and 1'
      },
      {
        input: '1 -> 1 -> 1 -> 1',
        output: '1',
        explanation: 'All duplicates removed'
      }
    ],
    constraints: [
      'The list is singly linked',
      'Values can be any integer'
    ],
    hints: [
      { order: 1, content: 'Use a hash set to track which values have been seen.' },
      { order: 2, content: 'Without extra space, you can use two pointers: one iterating, one checking all following nodes.' },
      { order: 3, content: 'The no-buffer solution is O(n²) time but O(1) space.' }
    ],
    testCases: [
      { id: '1', input: '[1, 2, 3, 2, 1]', expectedOutput: '[1, 2, 3]', isHidden: false },
      { id: '2', input: '[1, 1, 1, 1]', expectedOutput: '[1]', isHidden: false },
      { id: '3', input: '[1, 2, 3, 4, 5]', expectedOutput: '[1, 2, 3, 4, 5]', isHidden: false },
      { id: '4', input: '[]', expectedOutput: '[]', isHidden: false },
      { id: '5', input: '[5]', expectedOutput: '[5]', isHidden: true },
      { id: '6', input: '[1, 2, 1, 3, 2, 4, 3]', expectedOutput: '[1, 2, 3, 4]', isHidden: true }
    ]
  },
  {
    id: '11',
    title: 'Return Kth to Last',
    slug: 'return-kth-to-last',
    difficulty: 'EASY',
    category: 'Linked Lists',
    description: `Implement an algorithm to find the kth to last element of a singly linked list.

Note: k=1 would return the last element, k=2 would return the second to last, etc.`,
    examples: [
      {
        input: 'list = 1 -> 2 -> 3 -> 4 -> 5, k = 2',
        output: '4',
        explanation: 'The 2nd to last element is 4'
      },
      {
        input: 'list = 1 -> 2 -> 3, k = 3',
        output: '1',
        explanation: 'The 3rd to last element is the first element'
      }
    ],
    constraints: [
      'k is guaranteed to be valid (1 <= k <= length)',
      'List has at least one element'
    ],
    hints: [
      { order: 1, content: 'What if you knew the linked list length? You could just iterate to (length - k).' },
      { order: 2, content: 'Try using two pointers, one k nodes ahead of the other.' },
      { order: 3, content: 'When the first pointer reaches the end, the second pointer is at the kth to last element.' }
    ],
    testCases: [
      { id: '1', input: '[1, 2, 3, 4, 5], 2', expectedOutput: '4', isHidden: false },
      { id: '2', input: '[1, 2, 3], 3', expectedOutput: '1', isHidden: false },
      { id: '3', input: '[1, 2, 3], 1', expectedOutput: '3', isHidden: false },
      { id: '4', input: '[5], 1', expectedOutput: '5', isHidden: false },
      { id: '5', input: '[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5', expectedOutput: '6', isHidden: true },
      { id: '6', input: '[10, 20, 30, 40, 50], 4', expectedOutput: '20', isHidden: true }
    ]
  },
  {
    id: '12',
    title: 'Delete Middle Node',
    slug: 'delete-middle-node',
    difficulty: 'EASY',
    category: 'Linked Lists',
    description: `Implement an algorithm to delete a node in the middle (i.e., any node but the first and last node, not necessarily the exact middle) of a singly linked list, given only access to that node.

You are given the node to delete, not access to the head of the list.`,
    examples: [
      {
        input: 'list = a -> b -> c -> d -> e -> f, node = c',
        output: 'a -> b -> d -> e -> f',
        explanation: 'Node c is removed from the list'
      }
    ],
    constraints: [
      'You only have access to the node to be deleted',
      'The node is guaranteed not to be the last node',
      'The node is guaranteed not to be the first node'
    ],
    hints: [
      { order: 1, content: 'You cannot access the previous node, so you cannot do a traditional delete.' },
      { order: 2, content: 'Can you copy data from the next node to the current node?' },
      { order: 3, content: 'Copy the next node\'s data to this node, then delete the next node.' }
    ],
    testCases: [
      { id: '1', input: '[1, 2, 3, 4, 5], node_index=2', expectedOutput: '[1, 2, 4, 5]', isHidden: false },
      { id: '2', input: '[1, 2, 3], node_index=1', expectedOutput: '[1, 3]', isHidden: false },
      { id: '3', input: '[a, b, c, d, e], node_index=2', expectedOutput: '[a, b, d, e]', isHidden: false },
      { id: '4', input: '[1, 2, 3, 4], node_index=1', expectedOutput: '[1, 3, 4]', isHidden: true },
      { id: '5', input: '[1, 2, 3, 4], node_index=2', expectedOutput: '[1, 2, 4]', isHidden: true },
      { id: '6', input: '[10, 20, 30, 40, 50], node_index=3', expectedOutput: '[10, 20, 30, 50]', isHidden: true }
    ]
  },
  {
    id: '13',
    title: 'Partition',
    slug: 'partition',
    difficulty: 'MEDIUM',
    category: 'Linked Lists',
    description: `Write code to partition a linked list around a value x, such that all nodes less than x come before all nodes greater than or equal to x.

The partition element x can appear anywhere in the "right partition"; it does not need to appear between the left and right partitions.

**Important:** The relative order within each partition does not need to be preserved.`,
    examples: [
      {
        input: 'list = 3 -> 5 -> 8 -> 5 -> 10 -> 2 -> 1, x = 5',
        output: '3 -> 2 -> 1 -> 5 -> 8 -> 5 -> 10',
        explanation: 'All elements < 5 come before elements >= 5'
      }
    ],
    constraints: [
      'Partition value may or may not be in the list',
      'Order within partitions does not need to be preserved'
    ],
    hints: [
      { order: 1, content: 'Create two separate linked lists: one for elements less than x, one for elements >= x.' },
      { order: 2, content: 'At the end, merge the two lists together.' },
      { order: 3, content: 'Alternatively, grow the list at the head and tail simultaneously.' }
    ],
    testCases: [
      { id: '1', input: '[3, 5, 8, 5, 10, 2, 1], 5', expectedOutput: '[3, 2, 1, 5, 8, 5, 10]', isHidden: false },
      { id: '2', input: '[1, 2, 3], 2', expectedOutput: '[1, 2, 3]', isHidden: false },
      { id: '3', input: '[3, 2, 1], 2', expectedOutput: '[1, 3, 2]', isHidden: false },
      { id: '4', input: '[1], 2', expectedOutput: '[1]', isHidden: true },
      { id: '5', input: '[5, 5, 5], 5', expectedOutput: '[5, 5, 5]', isHidden: true },
      { id: '6', input: '[1, 4, 3, 2, 5, 2], 3', expectedOutput: '[1, 2, 2, 4, 3, 5]', isHidden: true }
    ]
  },
  {
    id: '14',
    title: 'Sum Lists',
    slug: 'sum-lists',
    difficulty: 'MEDIUM',
    category: 'Linked Lists',
    description: `You have two numbers represented by a linked list, where each node contains a single digit. The digits are stored in reverse order, such that the 1's digit is at the head of the list.

Write a function that adds the two numbers and returns the sum as a linked list.

**Follow-up:** What if the digits are stored in forward order?`,
    examples: [
      {
        input: '(7 -> 1 -> 6) + (5 -> 9 -> 2)',
        output: '2 -> 1 -> 9',
        explanation: '617 + 295 = 912, stored in reverse: 2 -> 1 -> 9'
      },
      {
        input: '(9 -> 9) + (1)',
        output: '0 -> 0 -> 1',
        explanation: '99 + 1 = 100, stored in reverse: 0 -> 0 -> 1'
      }
    ],
    constraints: [
      'Each node contains a single digit (0-9)',
      'Numbers are stored in reverse order',
      'Handle different length lists'
    ],
    hints: [
      { order: 1, content: 'Think about how you do addition by hand. You add digit by digit, carrying as needed.' },
      { order: 2, content: 'Traverse both lists simultaneously, adding digits and tracking carry.' },
      { order: 3, content: 'Don\'t forget to add an extra node if there\'s a carry at the end.' }
    ],
    testCases: [
      { id: '1', input: '[7, 1, 6], [5, 9, 2]', expectedOutput: '[2, 1, 9]', isHidden: false },
      { id: '2', input: '[9, 9], [1]', expectedOutput: '[0, 0, 1]', isHidden: false },
      { id: '3', input: '[1, 2, 3], [4, 5, 6]', expectedOutput: '[5, 7, 9]', isHidden: false },
      { id: '4', input: '[0], [0]', expectedOutput: '[0]', isHidden: false },
      { id: '5', input: '[9, 9, 9], [9, 9, 9]', expectedOutput: '[8, 9, 9, 1]', isHidden: true },
      { id: '6', input: '[5], [5]', expectedOutput: '[0, 1]', isHidden: true }
    ]
  },
  {
    id: '15',
    title: 'Palindrome (Linked List)',
    slug: 'palindrome-linked-list',
    difficulty: 'MEDIUM',
    category: 'Linked Lists',
    description: `Implement a function to check if a linked list is a palindrome.`,
    examples: [
      {
        input: '1 -> 2 -> 2 -> 1',
        output: 'true',
        explanation: 'Reads the same forwards and backwards'
      },
      {
        input: '1 -> 2 -> 3 -> 2 -> 1',
        output: 'true',
        explanation: 'Palindrome with odd length'
      },
      {
        input: '1 -> 2 -> 3',
        output: 'false',
        explanation: 'Not a palindrome'
      }
    ],
    constraints: [
      'The list is singly linked',
      'Consider both even and odd length lists'
    ],
    hints: [
      { order: 1, content: 'You could reverse the list and compare, but this requires extra space or modifying the original.' },
      { order: 2, content: 'Try using a stack to store the first half, then compare with the second half.' },
      { order: 3, content: 'Use fast/slow pointers to find the middle, then reverse the second half and compare.' }
    ],
    testCases: [
      { id: '1', input: '[1, 2, 2, 1]', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '[1, 2, 3, 2, 1]', expectedOutput: 'true', isHidden: false },
      { id: '3', input: '[1, 2, 3]', expectedOutput: 'false', isHidden: false },
      { id: '4', input: '[1]', expectedOutput: 'true', isHidden: false },
      { id: '5', input: '[1, 2]', expectedOutput: 'false', isHidden: true },
      { id: '6', input: '[1, 2, 3, 4, 3, 2, 1]', expectedOutput: 'true', isHidden: true }
    ]
  },

  // Chapter 3: Stacks and Queues
  {
    id: '16',
    title: 'Three in One',
    slug: 'three-in-one',
    difficulty: 'EASY',
    category: 'Stacks and Queues',
    description: `Describe how you could use a single array to implement three stacks.`,
    examples: [
      {
        input: 'push(0, 1), push(1, 2), push(2, 3), pop(0)',
        output: '1',
        explanation: 'Push 1 to stack 0, 2 to stack 1, 3 to stack 2, then pop from stack 0'
      }
    ],
    constraints: [
      'Use a single array for all three stacks',
      'Support push, pop, peek, isEmpty operations'
    ],
    hints: [
      { order: 1, content: 'The simplest approach is to divide the array into three equal parts.' },
      { order: 2, content: 'Stack 1: [0, n/3), Stack 2: [n/3, 2n/3), Stack 3: [2n/3, n).' },
      { order: 3, content: 'For a more flexible approach, allow stacks to grow dynamically.' }
    ],
    testCases: [
      { id: '1', input: 'push(0,1), pop(0)', expectedOutput: '1', isHidden: false },
      { id: '2', input: 'push(0,1), push(0,2), pop(0)', expectedOutput: '2', isHidden: false },
      { id: '3', input: 'push(1,5), push(2,10), pop(1)', expectedOutput: '5', isHidden: false },
      { id: '4', input: 'isEmpty(0)', expectedOutput: 'true', isHidden: true },
      { id: '5', input: 'push(0,1), isEmpty(0)', expectedOutput: 'false', isHidden: true },
      { id: '6', input: 'push(0,1), push(1,2), push(2,3), peek(1)', expectedOutput: '2', isHidden: true }
    ]
  },
  {
    id: '17',
    title: 'Stack Min',
    slug: 'stack-min',
    difficulty: 'EASY',
    category: 'Stacks and Queues',
    description: `How would you design a stack which, in addition to push and pop, has a function min which returns the minimum element?

Push, pop and min should all operate in O(1) time.`,
    examples: [
      {
        input: 'push(5), push(6), push(3), push(7), min()',
        output: '3',
        explanation: 'Minimum element in the stack is 3'
      },
      {
        input: 'push(5), push(6), push(3), push(7), pop(), min()',
        output: '3',
        explanation: 'After popping 7, minimum is still 3'
      },
      {
        input: 'push(5), push(6), push(3), push(7), pop(), pop(), min()',
        output: '5',
        explanation: 'After popping 7 and 3, minimum is 5'
      }
    ],
    constraints: [
      'All operations must be O(1) time',
      'Stack may contain duplicate values'
    ],
    hints: [
      { order: 1, content: 'Consider keeping track of the minimum at each state.' },
      { order: 2, content: 'Each node could record the minimum beneath it.' },
      { order: 3, content: 'Or use an additional stack to track minimums.' }
    ],
    testCases: [
      { id: '1', input: 'push(5), min()', expectedOutput: '5', isHidden: false },
      { id: '2', input: 'push(5), push(3), min()', expectedOutput: '3', isHidden: false },
      { id: '3', input: 'push(5), push(3), pop(), min()', expectedOutput: '5', isHidden: false },
      { id: '4', input: 'push(2), push(2), pop(), min()', expectedOutput: '2', isHidden: true },
      { id: '5', input: 'push(1), push(2), push(3), min()', expectedOutput: '1', isHidden: true },
      { id: '6', input: 'push(3), push(2), push(1), pop(), pop(), min()', expectedOutput: '3', isHidden: true }
    ]
  },
  {
    id: '18',
    title: 'Queue via Stacks',
    slug: 'queue-via-stacks',
    difficulty: 'MEDIUM',
    category: 'Stacks and Queues',
    description: `Implement a MyQueue class which implements a queue using two stacks.`,
    examples: [
      {
        input: 'enqueue(1), enqueue(2), dequeue()',
        output: '1',
        explanation: 'Queue is FIFO, so first element (1) is returned'
      },
      {
        input: 'enqueue(1), enqueue(2), enqueue(3), dequeue(), dequeue()',
        output: '2',
        explanation: 'After dequeuing 1, dequeue returns 2'
      }
    ],
    constraints: [
      'Use only standard stack operations (push, pop, peek, isEmpty)',
      'Cannot use any other data structure for storage'
    ],
    hints: [
      { order: 1, content: 'A queue is FIFO. A stack is LIFO. How can you get FIFO behavior?' },
      { order: 2, content: 'If you push elements onto stack1, then pop them all to stack2, the order reverses.' },
      { order: 3, content: 'Use stack1 for enqueue, stack2 for dequeue. Move elements lazily.' }
    ],
    testCases: [
      { id: '1', input: 'enqueue(1), dequeue()', expectedOutput: '1', isHidden: false },
      { id: '2', input: 'enqueue(1), enqueue(2), dequeue()', expectedOutput: '1', isHidden: false },
      { id: '3', input: 'enqueue(1), enqueue(2), dequeue(), dequeue()', expectedOutput: '2', isHidden: false },
      { id: '4', input: 'enqueue(1), dequeue(), enqueue(2), dequeue()', expectedOutput: '2', isHidden: true },
      { id: '5', input: 'enqueue(5), enqueue(10), enqueue(15), dequeue(), dequeue()', expectedOutput: '10', isHidden: true },
      { id: '6', input: 'enqueue(1), enqueue(2), enqueue(3), dequeue(), enqueue(4), dequeue()', expectedOutput: '2', isHidden: true }
    ]
  },
  {
    id: '19',
    title: 'Sort Stack',
    slug: 'sort-stack',
    difficulty: 'MEDIUM',
    category: 'Stacks and Queues',
    description: `Write a program to sort a stack such that the smallest items are on the top.

You can use an additional temporary stack, but you may not copy the elements into any other data structure (such as an array).

The stack supports the following operations: push, pop, peek, and isEmpty.`,
    examples: [
      {
        input: 'stack = [5, 3, 1, 4, 2] (top is 2)',
        output: '[5, 4, 3, 2, 1] (top is 1)',
        explanation: 'Stack sorted with smallest on top'
      }
    ],
    constraints: [
      'Can only use one additional stack',
      'Cannot use arrays or other data structures',
      'Smallest element should be on top'
    ],
    hints: [
      { order: 1, content: 'One approach: repeatedly find the minimum and push it to the result stack.' },
      { order: 2, content: 'Better approach: use the temporary stack to hold items in sorted order.' },
      { order: 3, content: 'Pop from input, find the right position in temp stack by moving elements back and forth.' }
    ],
    testCases: [
      { id: '1', input: '[5, 3, 1, 4, 2]', expectedOutput: '[5, 4, 3, 2, 1]', isHidden: false },
      { id: '2', input: '[1, 2, 3]', expectedOutput: '[3, 2, 1]', isHidden: false },
      { id: '3', input: '[3, 2, 1]', expectedOutput: '[3, 2, 1]', isHidden: false },
      { id: '4', input: '[1]', expectedOutput: '[1]', isHidden: true },
      { id: '5', input: '[2, 2, 2]', expectedOutput: '[2, 2, 2]', isHidden: true },
      { id: '6', input: '[10, 5, 15, 20, 1]', expectedOutput: '[20, 15, 10, 5, 1]', isHidden: true }
    ]
  },

  // Chapter 4: Trees and Graphs
  {
    id: '20',
    title: 'Route Between Nodes',
    slug: 'route-between-nodes',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `Given a directed graph, design an algorithm to find out whether there is a route between two nodes.`,
    examples: [
      {
        input: 'graph with edges: 0->1, 0->2, 1->2, 2->3, start=0, end=3',
        output: 'true',
        explanation: 'Path exists: 0 -> 2 -> 3'
      },
      {
        input: 'graph with edges: 0->1, 2->3, start=0, end=3',
        output: 'false',
        explanation: 'No path from 0 to 3'
      }
    ],
    constraints: [
      'Graph is directed',
      'Graph may contain cycles',
      'Nodes are numbered 0 to n-1'
    ],
    hints: [
      { order: 1, content: 'Use BFS or DFS starting from the start node.' },
      { order: 2, content: 'Track visited nodes to handle cycles.' },
      { order: 3, content: 'Return true if you reach the end node during traversal.' }
    ],
    testCases: [
      { id: '1', input: '[[1,2],[2],[3],[]], 0, 3', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '[[1],[],[3],[]], 0, 3', expectedOutput: 'false', isHidden: false },
      { id: '3', input: '[[]], 0, 0', expectedOutput: 'true', isHidden: false },
      { id: '4', input: '[[1],[0]], 0, 1', expectedOutput: 'true', isHidden: true },
      { id: '5', input: '[[1],[2],[0]], 0, 2', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '[[1,2,3],[2],[],[]], 0, 3', expectedOutput: 'true', isHidden: true }
    ]
  },
  {
    id: '21',
    title: 'Minimal Tree',
    slug: 'minimal-tree',
    difficulty: 'EASY',
    category: 'Trees and Graphs',
    description: `Given a sorted (increasing order) array with unique integer elements, write an algorithm to create a binary search tree with minimal height.`,
    examples: [
      {
        input: '[1, 2, 3, 4, 5, 6, 7]',
        output: 'BST with root 4, height 2',
        explanation: 'Balanced BST: 4 as root, [1,2,3] in left subtree, [5,6,7] in right subtree'
      },
      {
        input: '[1, 2, 3]',
        output: 'BST with root 2, height 1',
        explanation: '2 is root, 1 is left child, 3 is right child'
      }
    ],
    constraints: [
      'Array is sorted in increasing order',
      'All elements are unique',
      'Create a BST with minimal possible height'
    ],
    hints: [
      { order: 1, content: 'For minimal height, the tree should be balanced.' },
      { order: 2, content: 'The middle element should be the root.' },
      { order: 3, content: 'Recursively create left and right subtrees from the left and right halves of the array.' }
    ],
    testCases: [
      { id: '1', input: '[1, 2, 3, 4, 5, 6, 7]', expectedOutput: 'height=2, root=4', isHidden: false },
      { id: '2', input: '[1, 2, 3]', expectedOutput: 'height=1, root=2', isHidden: false },
      { id: '3', input: '[1]', expectedOutput: 'height=0, root=1', isHidden: false },
      { id: '4', input: '[1, 2]', expectedOutput: 'height=1, root=1 or 2', isHidden: true },
      { id: '5', input: '[1, 2, 3, 4, 5]', expectedOutput: 'height=2, root=3', isHidden: true },
      { id: '6', input: '[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]', expectedOutput: 'height=3, root=8', isHidden: true }
    ]
  },
  {
    id: '22',
    title: 'Check Balanced',
    slug: 'check-balanced',
    difficulty: 'EASY',
    category: 'Trees and Graphs',
    description: `Implement a function to check if a binary tree is balanced.

For the purposes of this question, a balanced tree is defined to be a tree such that the heights of the two subtrees of any node never differ by more than one.`,
    examples: [
      {
        input: 'Tree: [3,9,20,null,null,15,7]',
        output: 'true',
        explanation: 'Left subtree height = 1, Right subtree height = 2, difference = 1'
      },
      {
        input: 'Tree: [1,2,2,3,3,null,null,4,4]',
        output: 'false',
        explanation: 'Left subtree is much deeper than right'
      }
    ],
    constraints: [
      'Check balance at every node, not just the root',
      'Empty tree is considered balanced'
    ],
    hints: [
      { order: 1, content: 'Think about the definition of balanced. What needs to be true at every node?' },
      { order: 2, content: 'A brute force approach checks height at every node, but this is inefficient.' },
      { order: 3, content: 'Can you compute height and check balance in a single traversal?' }
    ],
    testCases: [
      { id: '1', input: '[3,9,20,null,null,15,7]', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '[1,2,2,3,3,null,null,4,4]', expectedOutput: 'false', isHidden: false },
      { id: '3', input: '[]', expectedOutput: 'true', isHidden: false },
      { id: '4', input: '[1]', expectedOutput: 'true', isHidden: true },
      { id: '5', input: '[1,2,3,4,5,6,7]', expectedOutput: 'true', isHidden: true },
      { id: '6', input: '[1,2,null,3,null,4]', expectedOutput: 'false', isHidden: true }
    ]
  },
  {
    id: '23',
    title: 'Validate BST',
    slug: 'validate-bst',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `Implement a function to check if a binary tree is a binary search tree.`,
    examples: [
      {
        input: 'Tree: [2,1,3]',
        output: 'true',
        explanation: '1 < 2 < 3, valid BST'
      },
      {
        input: 'Tree: [5,1,4,null,null,3,6]',
        output: 'false',
        explanation: 'Node 4 is in right subtree but is less than root 5'
      }
    ],
    constraints: [
      'A valid BST has all left descendants <= node < all right descendants',
      'Duplicate values: left subtree can have values equal to the node'
    ],
    hints: [
      { order: 1, content: 'It\'s not sufficient to just check left child < node < right child.' },
      { order: 2, content: 'You need to check that ALL nodes in the left subtree are less than the current node.' },
      { order: 3, content: 'Track the valid range (min, max) for each node as you traverse.' }
    ],
    testCases: [
      { id: '1', input: '[2,1,3]', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '[5,1,4,null,null,3,6]', expectedOutput: 'false', isHidden: false },
      { id: '3', input: '[1]', expectedOutput: 'true', isHidden: false },
      { id: '4', input: '[]', expectedOutput: 'true', isHidden: true },
      { id: '5', input: '[5,4,6,null,null,3,7]', expectedOutput: 'false', isHidden: true },
      { id: '6', input: '[10,5,15,null,null,6,20]', expectedOutput: 'false', isHidden: true }
    ]
  },

  // Chapter 8: Recursion and Dynamic Programming
  {
    id: '24',
    title: 'Triple Step',
    slug: 'triple-step',
    difficulty: 'EASY',
    category: 'Recursion and Dynamic Programming',
    description: `A child is running up a staircase with n steps and can hop either 1 step, 2 steps, or 3 steps at a time.

Implement a method to count how many possible ways the child can run up the stairs.`,
    examples: [
      {
        input: 'n = 3',
        output: '4',
        explanation: 'Ways: (1,1,1), (1,2), (2,1), (3)'
      },
      {
        input: 'n = 4',
        output: '7',
        explanation: 'Ways: (1,1,1,1), (1,1,2), (1,2,1), (2,1,1), (2,2), (1,3), (3,1)'
      }
    ],
    constraints: [
      'n is a positive integer',
      'Can hop 1, 2, or 3 steps at a time'
    ],
    hints: [
      { order: 1, content: 'Think about this recursively. How many ways are there to get to step n?' },
      { order: 2, content: 'To get to step n, you could have come from step n-1, n-2, or n-3.' },
      { order: 3, content: 'Use memoization or bottom-up DP to avoid recalculating.' }
    ],
    testCases: [
      { id: '1', input: '1', expectedOutput: '1', isHidden: false },
      { id: '2', input: '2', expectedOutput: '2', isHidden: false },
      { id: '3', input: '3', expectedOutput: '4', isHidden: false },
      { id: '4', input: '4', expectedOutput: '7', isHidden: false },
      { id: '5', input: '5', expectedOutput: '13', isHidden: true },
      { id: '6', input: '10', expectedOutput: '274', isHidden: true }
    ]
  },
  {
    id: '25',
    title: 'Robot in a Grid',
    slug: 'robot-in-a-grid',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Imagine a robot sitting on the upper left corner of grid with r rows and c columns. The robot can only move in two directions, right and down, but certain cells are "off limits" such that the robot cannot step on them.

Design an algorithm to find a path for the robot from the top left to the bottom right.`,
    examples: [
      {
        input: '[[0,0,0],[0,1,0],[0,0,0]] (1 = blocked)',
        output: '[(0,0), (0,1), (0,2), (1,2), (2,2)]',
        explanation: 'Path goes around the blocked cell'
      },
      {
        input: '[[0,1],[0,0]]',
        output: '[(0,0), (1,0), (1,1)]',
        explanation: 'Go down then right'
      }
    ],
    constraints: [
      'Robot starts at (0, 0)',
      'Robot ends at (r-1, c-1)',
      'Can only move right or down',
      '1 indicates blocked cell, 0 indicates open'
    ],
    hints: [
      { order: 1, content: 'Start from the end and work backwards, or start from the beginning.' },
      { order: 2, content: 'Use recursion with memoization to avoid revisiting failed paths.' },
      { order: 3, content: 'Track which cells lead to dead ends to optimize.' }
    ],
    testCases: [
      { id: '1', input: '[[0,0,0],[0,1,0],[0,0,0]]', expectedOutput: 'path exists', isHidden: false },
      { id: '2', input: '[[0,1],[0,0]]', expectedOutput: 'path exists', isHidden: false },
      { id: '3', input: '[[0,1],[1,0]]', expectedOutput: 'no path', isHidden: false },
      { id: '4', input: '[[0]]', expectedOutput: 'path exists', isHidden: true },
      { id: '5', input: '[[0,0],[0,0]]', expectedOutput: 'path exists', isHidden: true },
      { id: '6', input: '[[0,0,1],[1,0,1],[1,0,0]]', expectedOutput: 'path exists', isHidden: true }
    ]
  },
  {
    id: '26',
    title: 'Power Set',
    slug: 'power-set',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Write a method to return all subsets of a set.`,
    examples: [
      {
        input: '[1, 2, 3]',
        output: '[[], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]]',
        explanation: 'All 2^3 = 8 subsets'
      },
      {
        input: '[1, 2]',
        output: '[[], [1], [2], [1,2]]',
        explanation: 'All 2^2 = 4 subsets'
      }
    ],
    constraints: [
      'All elements in the set are unique',
      'Return all 2^n subsets'
    ],
    hints: [
      { order: 1, content: 'Think about it recursively. For each element, it\'s either in a subset or not.' },
      { order: 2, content: 'P(n) = P(n-1) + [each subset in P(n-1) with element n added].' },
      { order: 3, content: 'You can also use binary numbers to represent which elements are included.' }
    ],
    testCases: [
      { id: '1', input: '[]', expectedOutput: '[[]]', isHidden: false },
      { id: '2', input: '[1]', expectedOutput: '[[], [1]]', isHidden: false },
      { id: '3', input: '[1, 2]', expectedOutput: '[[], [1], [2], [1, 2]]', isHidden: false },
      { id: '4', input: '[1, 2, 3]', expectedOutput: '8 subsets', isHidden: true },
      { id: '5', input: '[1, 2, 3, 4]', expectedOutput: '16 subsets', isHidden: true },
      { id: '6', input: '[a, b, c]', expectedOutput: '8 subsets', isHidden: true }
    ]
  },
  {
    id: '27',
    title: 'Permutations without Dups',
    slug: 'permutations-without-dups',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Write a method to compute all permutations of a string of unique characters.`,
    examples: [
      {
        input: '"abc"',
        output: '["abc", "acb", "bac", "bca", "cab", "cba"]',
        explanation: 'All 3! = 6 permutations'
      },
      {
        input: '"ab"',
        output: '["ab", "ba"]',
        explanation: 'All 2! = 2 permutations'
      }
    ],
    constraints: [
      'All characters in the string are unique',
      'String contains only lowercase letters'
    ],
    hints: [
      { order: 1, content: 'Think recursively. If you have permutations of n-1 characters, how do you get permutations of n?' },
      { order: 2, content: 'For each permutation of the substring, insert the new character at each position.' },
      { order: 3, content: 'Or, for each character, make it the first character and permute the rest.' }
    ],
    testCases: [
      { id: '1', input: '""', expectedOutput: '[""]', isHidden: false },
      { id: '2', input: '"a"', expectedOutput: '["a"]', isHidden: false },
      { id: '3', input: '"ab"', expectedOutput: '["ab", "ba"]', isHidden: false },
      { id: '4', input: '"abc"', expectedOutput: '6 permutations', isHidden: true },
      { id: '5', input: '"abcd"', expectedOutput: '24 permutations', isHidden: true },
      { id: '6', input: '"xyz"', expectedOutput: '6 permutations', isHidden: true }
    ]
  },
  {
    id: '28',
    title: 'Parens',
    slug: 'parens',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Implement an algorithm to print all valid (properly opened and closed) combinations of n pairs of parentheses.`,
    examples: [
      {
        input: 'n = 3',
        output: '["((()))", "(()())", "(())()", "()(())", "()()()"]',
        explanation: 'All valid combinations of 3 pairs'
      },
      {
        input: 'n = 2',
        output: '["(())", "()()"]',
        explanation: 'All valid combinations of 2 pairs'
      }
    ],
    constraints: [
      'Each combination must have n opening and n closing parentheses',
      'At any point, closing parens cannot exceed opening parens'
    ],
    hints: [
      { order: 1, content: 'Build the string recursively, character by character.' },
      { order: 2, content: 'Track how many open and close parens you\'ve used.' },
      { order: 3, content: 'You can add an open paren if you have some left. You can add a close paren if it doesn\'t exceed open parens.' }
    ],
    testCases: [
      { id: '1', input: '1', expectedOutput: '["()"]', isHidden: false },
      { id: '2', input: '2', expectedOutput: '["(())", "()()"]', isHidden: false },
      { id: '3', input: '3', expectedOutput: '5 combinations', isHidden: false },
      { id: '4', input: '0', expectedOutput: '[""]', isHidden: true },
      { id: '5', input: '4', expectedOutput: '14 combinations', isHidden: true },
      { id: '6', input: '5', expectedOutput: '42 combinations', isHidden: true }
    ]
  },

  // Chapter 10: Sorting and Searching
  {
    id: '29',
    title: 'Sorted Merge',
    slug: 'sorted-merge',
    difficulty: 'EASY',
    category: 'Sorting and Searching',
    description: `You are given two sorted arrays, A and B, where A has a large enough buffer at the end to hold B.

Write a method to merge B into A in sorted order.`,
    examples: [
      {
        input: 'A = [1, 3, 5, 0, 0, 0], B = [2, 4, 6], lastA = 3, lastB = 3',
        output: '[1, 2, 3, 4, 5, 6]',
        explanation: 'B merged into A in sorted order'
      }
    ],
    constraints: [
      'A has enough space at the end to hold all of B',
      'Both arrays are already sorted',
      'Merge in-place in array A'
    ],
    hints: [
      { order: 1, content: 'If you start from the beginning, you\'ll overwrite elements in A.' },
      { order: 2, content: 'Start from the end of both arrays and work backwards.' },
      { order: 3, content: 'Compare elements and place the larger one at the end of A.' }
    ],
    testCases: [
      { id: '1', input: '[1,3,5,0,0,0], [2,4,6], 3, 3', expectedOutput: '[1,2,3,4,5,6]', isHidden: false },
      { id: '2', input: '[1,2,3,0,0], [4,5], 3, 2', expectedOutput: '[1,2,3,4,5]', isHidden: false },
      { id: '3', input: '[4,5,6,0,0,0], [1,2,3], 3, 3', expectedOutput: '[1,2,3,4,5,6]', isHidden: false },
      { id: '4', input: '[1,0], [2], 1, 1', expectedOutput: '[1,2]', isHidden: true },
      { id: '5', input: '[0], [1], 0, 1', expectedOutput: '[1]', isHidden: true },
      { id: '6', input: '[2,4,6,8,0,0,0,0], [1,3,5,7], 4, 4', expectedOutput: '[1,2,3,4,5,6,7,8]', isHidden: true }
    ]
  },
  {
    id: '30',
    title: 'Search in Rotated Array',
    slug: 'search-in-rotated-array',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `Given a sorted array of n integers that has been rotated an unknown number of times, write code to find an element in the array.

You may assume that the array was originally sorted in increasing order.`,
    examples: [
      {
        input: 'arr = [15, 16, 19, 20, 25, 1, 3, 4, 5, 7, 10, 14], target = 5',
        output: '8',
        explanation: '5 is at index 8'
      },
      {
        input: 'arr = [4, 5, 6, 7, 0, 1, 2], target = 0',
        output: '4',
        explanation: '0 is at index 4'
      }
    ],
    constraints: [
      'Original array was sorted in increasing order',
      'Array has been rotated an unknown number of times',
      'All elements are unique'
    ],
    hints: [
      { order: 1, content: 'A sorted rotated array has two sorted subarrays.' },
      { order: 2, content: 'Use binary search, but determine which half is sorted.' },
      { order: 3, content: 'If the target is in the sorted half, search there. Otherwise, search the other half.' }
    ],
    testCases: [
      { id: '1', input: '[15,16,19,20,25,1,3,4,5,7,10,14], 5', expectedOutput: '8', isHidden: false },
      { id: '2', input: '[4,5,6,7,0,1,2], 0', expectedOutput: '4', isHidden: false },
      { id: '3', input: '[4,5,6,7,0,1,2], 3', expectedOutput: '-1', isHidden: false },
      { id: '4', input: '[1], 1', expectedOutput: '0', isHidden: true },
      { id: '5', input: '[2,1], 1', expectedOutput: '1', isHidden: true },
      { id: '6', input: '[3,4,5,1,2], 4', expectedOutput: '1', isHidden: true }
    ]
  },

  // Additional Linked List problems
  {
    id: '31',
    title: 'Intersection',
    slug: 'intersection',
    difficulty: 'MEDIUM',
    category: 'Linked Lists',
    description: `Given two (singly) linked lists, determine if the two lists intersect. Return the intersecting node.

Note that the intersection is defined based on reference, not value. That is, if the kth node of the first linked list is the exact same node (by reference) as the jth node of the second linked list, then they are intersecting.`,
    examples: [
      { input: 'List1: 3->1->5->9->7->2->1, List2: 4->6->7->2->1 (intersect at 7)', output: 'Node with value 7', explanation: 'Both lists share the same nodes from 7 onwards' },
      { input: 'List1: 1->2->3, List2: 4->5->6', output: 'null', explanation: 'No intersection' }
    ],
    constraints: ['Lists are singly linked', 'Return null if no intersection'],
    hints: [
      { order: 1, content: 'If two lists intersect, they will have the same last node.' },
      { order: 2, content: 'Find the lengths of both lists and advance the pointer of the longer list.' },
      { order: 3, content: 'Then traverse both lists together until you find the intersection.' }
    ],
    testCases: [
      { id: '1', input: 'intersecting lists', expectedOutput: 'intersection node', isHidden: false },
      { id: '2', input: 'non-intersecting lists', expectedOutput: 'null', isHidden: false },
      { id: '3', input: 'same list', expectedOutput: 'head node', isHidden: true },
      { id: '4', input: 'one empty list', expectedOutput: 'null', isHidden: true }
    ]
  },
  {
    id: '32',
    title: 'Loop Detection',
    slug: 'loop-detection',
    difficulty: 'MEDIUM',
    category: 'Linked Lists',
    description: `Given a circular linked list, implement an algorithm that returns the node at the beginning of the loop.

A circular linked list is a (corrupt) linked list in which a node's next pointer points to an earlier node, making a loop.`,
    examples: [
      { input: 'A -> B -> C -> D -> E -> C (same C as earlier)', output: 'C', explanation: 'The loop starts at node C' },
      { input: 'A -> B -> C -> D -> E -> null', output: 'null', explanation: 'No loop exists' }
    ],
    constraints: ['Return the node at the start of the loop', 'Return null if no loop'],
    hints: [
      { order: 1, content: 'Use Floyd\'s cycle detection algorithm with fast and slow pointers.' },
      { order: 2, content: 'When they meet, move one pointer to head and advance both at same speed.' },
      { order: 3, content: 'They will meet at the loop start.' }
    ],
    testCases: [
      { id: '1', input: 'list with loop at position 2', expectedOutput: 'node at position 2', isHidden: false },
      { id: '2', input: 'list without loop', expectedOutput: 'null', isHidden: false },
      { id: '3', input: 'loop at head', expectedOutput: 'head', isHidden: true },
      { id: '4', input: 'single node loop', expectedOutput: 'that node', isHidden: true }
    ]
  },

  // Stacks and Queues
  {
    id: '33',
    title: 'Stack of Plates',
    slug: 'stack-of-plates',
    difficulty: 'MEDIUM',
    category: 'Stacks and Queues',
    description: `Imagine a (literal) stack of plates. If the stack gets too high, it might topple. Therefore, in real life, we would likely start a new stack when the previous stack exceeds some threshold.

Implement a data structure SetOfStacks that mimics this. SetOfStacks should be composed of several stacks and should create a new stack once the previous one exceeds capacity.

push() and pop() should behave identically to a single stack.

FOLLOW UP: Implement a function popAt(int index) which performs a pop operation on a specific sub-stack.`,
    examples: [
      { input: 'capacity=3, push 1,2,3,4,5', output: 'Two stacks: [1,2,3] and [4,5]', explanation: 'New stack created after capacity reached' }
    ],
    constraints: ['Each stack has a maximum capacity', 'pop() removes from the last stack'],
    hints: [
      { order: 1, content: 'Use an array/list of stacks.' },
      { order: 2, content: 'Push to the last stack unless it\'s at capacity.' },
      { order: 3, content: 'For popAt, you may need to shift elements between stacks.' }
    ],
    testCases: [
      { id: '1', input: 'push 5 elements, capacity 2', expectedOutput: '3 stacks', isHidden: false },
      { id: '2', input: 'push then pop', expectedOutput: 'correct value', isHidden: false },
      { id: '3', input: 'popAt middle stack', expectedOutput: 'correct value', isHidden: true }
    ]
  },
  {
    id: '34',
    title: 'Animal Shelter',
    slug: 'animal-shelter',
    difficulty: 'MEDIUM',
    category: 'Stacks and Queues',
    description: `An animal shelter, which holds only dogs and cats, operates on a strictly "first in, first out" basis.

People must adopt either the "oldest" (based on arrival time) of all animals at the shelter, or they can select whether they would prefer a dog or a cat (and will receive the oldest animal of that type).

They cannot select which specific animal they would like.

Create the data structures to maintain this system and implement operations such as enqueue, dequeueAny, dequeueDog, and dequeueCat.`,
    examples: [
      { input: 'enqueue(dog1), enqueue(cat1), enqueue(dog2), dequeueAny()', output: 'dog1', explanation: 'First animal in is first out' },
      { input: 'enqueue(dog1), enqueue(cat1), dequeueCat()', output: 'cat1', explanation: 'Oldest cat returned' }
    ],
    constraints: ['FIFO for each type and overall', 'Track arrival order'],
    hints: [
      { order: 1, content: 'Use separate queues for dogs and cats.' },
      { order: 2, content: 'Use a timestamp or order number to track arrival.' },
      { order: 3, content: 'For dequeueAny, compare the front of both queues.' }
    ],
    testCases: [
      { id: '1', input: 'mixed enqueue, dequeueAny', expectedOutput: 'oldest overall', isHidden: false },
      { id: '2', input: 'dequeueDog', expectedOutput: 'oldest dog', isHidden: false },
      { id: '3', input: 'dequeueCat', expectedOutput: 'oldest cat', isHidden: true }
    ]
  },

  // Trees and Graphs
  {
    id: '35',
    title: 'List of Depths',
    slug: 'list-of-depths',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `Given a binary tree, design an algorithm which creates a linked list of all the nodes at each depth.

If you have a tree with depth D, you'll have D linked lists.`,
    examples: [
      { input: 'Tree: [1,2,3,4,5,6,7]', output: '[[1], [2,3], [4,5,6,7]]', explanation: 'One list per level' }
    ],
    constraints: ['Return a list of linked lists', 'Each list contains nodes at that depth'],
    hints: [
      { order: 1, content: 'Use BFS (level-order traversal).' },
      { order: 2, content: 'Or use DFS and pass the level as a parameter.' },
      { order: 3, content: 'Pre-order traversal works well for DFS approach.' }
    ],
    testCases: [
      { id: '1', input: 'balanced tree depth 3', expectedOutput: '3 lists', isHidden: false },
      { id: '2', input: 'single node', expectedOutput: '1 list with 1 element', isHidden: false },
      { id: '3', input: 'skewed tree', expectedOutput: 'n lists of 1 element each', isHidden: true }
    ]
  },
  {
    id: '36',
    title: 'Successor',
    slug: 'successor',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `Write an algorithm to find the "next" node (i.e., in-order successor) of a given node in a binary search tree.

You may assume that each node has a link to its parent.`,
    examples: [
      { input: 'BST: [5,3,7,2,4,6,8], node=4', output: '5', explanation: 'In-order: 2,3,4,5,6,7,8 - next after 4 is 5' },
      { input: 'BST: [5,3,7,2,4,6,8], node=8', output: 'null', explanation: '8 is the last node in in-order traversal' }
    ],
    constraints: ['BST with parent pointers', 'Return null if no successor'],
    hints: [
      { order: 1, content: 'If the node has a right subtree, successor is the leftmost node in it.' },
      { order: 2, content: 'Otherwise, go up until you find a node that is a left child of its parent.' },
      { order: 3, content: 'That parent is the successor.' }
    ],
    testCases: [
      { id: '1', input: 'node with right child', expectedOutput: 'leftmost of right subtree', isHidden: false },
      { id: '2', input: 'node without right child', expectedOutput: 'ancestor', isHidden: false },
      { id: '3', input: 'rightmost node', expectedOutput: 'null', isHidden: true }
    ]
  },
  {
    id: '37',
    title: 'Build Order',
    slug: 'build-order',
    difficulty: 'HARD',
    category: 'Trees and Graphs',
    description: `You are given a list of projects and a list of dependencies (which is a list of pairs of projects, where the second project is dependent on the first project).

All of a project's dependencies must be built before the project is.

Find a build order that will allow the projects to be built. If there is no valid build order, return an error.`,
    examples: [
      { input: 'projects: a,b,c,d,e,f; deps: (a,d),(f,b),(b,d),(f,a),(d,c)', output: 'f,e,a,b,d,c (or similar valid order)', explanation: 'Topological sort of dependencies' },
      { input: 'projects: a,b; deps: (a,b),(b,a)', output: 'error', explanation: 'Circular dependency' }
    ],
    constraints: ['Return any valid build order', 'Return error if impossible (cycle)'],
    hints: [
      { order: 1, content: 'This is a topological sort problem.' },
      { order: 2, content: 'Build a graph and find nodes with no incoming edges first.' },
      { order: 3, content: 'Use DFS or BFS (Kahn\'s algorithm).' }
    ],
    testCases: [
      { id: '1', input: 'valid dependencies', expectedOutput: 'valid order', isHidden: false },
      { id: '2', input: 'circular dependency', expectedOutput: 'error', isHidden: false },
      { id: '3', input: 'no dependencies', expectedOutput: 'any order', isHidden: true }
    ]
  },
  {
    id: '38',
    title: 'First Common Ancestor',
    slug: 'first-common-ancestor',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `Design an algorithm and write code to find the first common ancestor of two nodes in a binary tree.

Avoid storing additional nodes in a data structure.

NOTE: This is not necessarily a binary search tree.`,
    examples: [
      { input: 'Tree: [3,5,1,6,2,0,8], nodes: 5 and 1', output: '3', explanation: '3 is the root and ancestor of both' },
      { input: 'Tree: [3,5,1,6,2,0,8], nodes: 5 and 4', output: '5', explanation: '5 is ancestor of 4, so LCA is 5' }
    ],
    constraints: ['Binary tree (not BST)', 'Minimize space usage'],
    hints: [
      { order: 1, content: 'If nodes have parent pointers, you can trace back to root.' },
      { order: 2, content: 'Without parent pointers, use recursion to search both subtrees.' },
      { order: 3, content: 'The LCA is where one node is in left subtree and one is in right.' }
    ],
    testCases: [
      { id: '1', input: 'nodes in different subtrees', expectedOutput: 'their common ancestor', isHidden: false },
      { id: '2', input: 'one node is ancestor of other', expectedOutput: 'the ancestor node', isHidden: false },
      { id: '3', input: 'same node twice', expectedOutput: 'that node', isHidden: true }
    ]
  },
  {
    id: '39',
    title: 'Check Subtree',
    slug: 'check-subtree',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `T1 and T2 are two very large binary trees, with T1 much bigger than T2.

Create an algorithm to determine if T2 is a subtree of T1.

A tree T2 is a subtree of T1 if there exists a node n in T1 such that the subtree of n is identical to T2. That is, if you cut off the tree at node n, the two trees would be identical.`,
    examples: [
      { input: 'T1: [3,4,5,1,2], T2: [4,1,2]', output: 'true', explanation: 'T2 matches the left subtree of T1' },
      { input: 'T1: [3,4,5,1,2,null,null,0], T2: [4,1,2]', output: 'false', explanation: 'Extra node makes them different' }
    ],
    constraints: ['T1 is much larger than T2', 'Subtree must be identical'],
    hints: [
      { order: 1, content: 'The simple approach: traverse T1 and when you find a matching root, compare trees.' },
      { order: 2, content: 'Alternative: serialize both trees and check if T2 string is in T1 string.' },
      { order: 3, content: 'Be careful with the serialization to handle edge cases.' }
    ],
    testCases: [
      { id: '1', input: 'T2 is subtree', expectedOutput: 'true', isHidden: false },
      { id: '2', input: 'T2 is not subtree', expectedOutput: 'false', isHidden: false },
      { id: '3', input: 'T2 is same as T1', expectedOutput: 'true', isHidden: true }
    ]
  },
  {
    id: '40',
    title: 'Paths with Sum',
    slug: 'paths-with-sum',
    difficulty: 'HARD',
    category: 'Trees and Graphs',
    description: `You are given a binary tree in which each node contains an integer value (which might be positive or negative).

Design an algorithm to count the number of paths that sum to a given value.

The path does not need to start or end at the root or a leaf, but it must go downwards (traveling only from parent nodes to child nodes).`,
    examples: [
      { input: 'Tree: [10,5,-3,3,2,null,11,3,-2,null,1], sum=8', output: '3', explanation: 'Paths: 5->3, 5->2->1, -3->11' }
    ],
    constraints: ['Path must go downwards', 'Can start/end anywhere', 'Values can be negative'],
    hints: [
      { order: 1, content: 'Brute force: from each node, count paths starting from that node.' },
      { order: 2, content: 'Optimize using running sum and hash map of prefix sums.' },
      { order: 3, content: 'Similar to finding subarrays with target sum.' }
    ],
    testCases: [
      { id: '1', input: 'tree with multiple paths', expectedOutput: 'count of paths', isHidden: false },
      { id: '2', input: 'no valid paths', expectedOutput: '0', isHidden: false },
      { id: '3', input: 'negative values', expectedOutput: 'correct count', isHidden: true }
    ]
  },

  // Bit Manipulation
  {
    id: '41',
    title: 'Insertion',
    slug: 'insertion',
    difficulty: 'MEDIUM',
    category: 'Bit Manipulation',
    description: `You are given two 32-bit numbers, N and M, and two bit positions, i and j.

Write a method to insert M into N such that M starts at bit j and ends at bit i.

You can assume that the bits j through i have enough space to fit all of M.`,
    examples: [
      { input: 'N = 10000000000 (1024), M = 10011 (19), i = 2, j = 6', output: '10001001100 (1100)', explanation: 'M inserted into bits 2-6 of N' }
    ],
    constraints: ['Bits j through i have enough space for M', '32-bit integers'],
    hints: [
      { order: 1, content: 'Clear bits i through j in N first.' },
      { order: 2, content: 'Shift M to the correct position.' },
      { order: 3, content: 'OR them together.' }
    ],
    testCases: [
      { id: '1', input: 'N=1024, M=19, i=2, j=6', expectedOutput: '1100', isHidden: false },
      { id: '2', input: 'N=0, M=31, i=0, j=4', expectedOutput: '31', isHidden: false },
      { id: '3', input: 'N=-1, M=0, i=2, j=4', expectedOutput: 'cleared bits', isHidden: true }
    ]
  },
  {
    id: '42',
    title: 'Flip Bit to Win',
    slug: 'flip-bit-to-win',
    difficulty: 'MEDIUM',
    category: 'Bit Manipulation',
    description: `You have an integer and you can flip exactly one bit from a 0 to a 1.

Write code to find the length of the longest sequence of 1s you could create.`,
    examples: [
      { input: '1775 (11011101111)', output: '8', explanation: 'Flip bit 4 to get 11011111111' },
      { input: '7 (111)', output: '4', explanation: 'Flip any adjacent 0 to extend' }
    ],
    constraints: ['Flip exactly one 0 to 1', 'Find longest consecutive 1s'],
    hints: [
      { order: 1, content: 'Walk through the bits and track the current and previous sequences of 1s.' },
      { order: 2, content: 'If there\'s a 0, the potential length is previous + 1 + current.' },
      { order: 3, content: 'Handle the case of consecutive 0s (reset previous).' }
    ],
    testCases: [
      { id: '1', input: '1775', expectedOutput: '8', isHidden: false },
      { id: '2', input: '7', expectedOutput: '4', isHidden: false },
      { id: '3', input: '0', expectedOutput: '1', isHidden: true },
      { id: '4', input: '-1 (all 1s)', expectedOutput: '32', isHidden: true }
    ]
  },
  {
    id: '43',
    title: 'Conversion',
    slug: 'conversion',
    difficulty: 'EASY',
    category: 'Bit Manipulation',
    description: `Write a function to determine the number of bits you would need to flip to convert integer A to integer B.`,
    examples: [
      { input: 'A = 29 (11101), B = 15 (01111)', output: '2', explanation: 'Flip bits at positions 1 and 4' },
      { input: 'A = 1, B = 2', output: '2', explanation: '01 to 10 requires 2 flips' }
    ],
    constraints: ['Count differing bits', 'Handle negative numbers'],
    hints: [
      { order: 1, content: 'XOR the two numbers - result has 1s where bits differ.' },
      { order: 2, content: 'Count the number of 1s in the XOR result.' },
      { order: 3, content: 'Use n & (n-1) to clear the lowest set bit.' }
    ],
    testCases: [
      { id: '1', input: '29, 15', expectedOutput: '2', isHidden: false },
      { id: '2', input: '1, 2', expectedOutput: '2', isHidden: false },
      { id: '3', input: '0, 0', expectedOutput: '0', isHidden: true },
      { id: '4', input: '-1, 0', expectedOutput: '32', isHidden: true }
    ]
  },
  {
    id: '44',
    title: 'Pairwise Swap',
    slug: 'pairwise-swap',
    difficulty: 'EASY',
    category: 'Bit Manipulation',
    description: `Write a program to swap odd and even bits in an integer with as few instructions as possible.

(e.g., bit 0 and bit 1 are swapped, bit 2 and bit 3 are swapped, and so on)`,
    examples: [
      { input: '23 (010111)', output: '43 (101011)', explanation: 'Odd and even bits swapped' },
      { input: '170 (10101010)', output: '85 (01010101)', explanation: 'All pairs swapped' }
    ],
    constraints: ['Swap adjacent bit pairs', 'Use minimal operations'],
    hints: [
      { order: 1, content: 'Use masks: 0xAAAAAAAA for even bits, 0x55555555 for odd bits.' },
      { order: 2, content: 'Shift even bits right and odd bits left.' },
      { order: 3, content: 'OR the results together.' }
    ],
    testCases: [
      { id: '1', input: '23', expectedOutput: '43', isHidden: false },
      { id: '2', input: '170', expectedOutput: '85', isHidden: false },
      { id: '3', input: '0', expectedOutput: '0', isHidden: true }
    ]
  },

  // Recursion and DP
  {
    id: '45',
    title: 'Magic Index',
    slug: 'magic-index',
    difficulty: 'EASY',
    category: 'Recursion and Dynamic Programming',
    description: `A magic index in an array A[0...n-1] is defined to be an index such that A[i] = i.

Given a sorted array of distinct integers, write a method to find a magic index, if one exists.

FOLLOW UP: What if the values are not distinct?`,
    examples: [
      { input: '[-40, -20, -1, 1, 2, 3, 5, 7, 9, 12, 13]', output: '7', explanation: 'A[7] = 7' },
      { input: '[0, 2, 3, 4, 5]', output: '0', explanation: 'A[0] = 0' }
    ],
    constraints: ['Array is sorted', 'For follow-up: values may not be distinct'],
    hints: [
      { order: 1, content: 'For distinct values, use binary search.' },
      { order: 2, content: 'If A[mid] < mid, the magic index must be to the right.' },
      { order: 3, content: 'For non-distinct values, you may need to search both sides.' }
    ],
    testCases: [
      { id: '1', input: '[-40,-20,-1,1,2,3,5,7,9,12,13]', expectedOutput: '7', isHidden: false },
      { id: '2', input: '[0,2,3,4,5]', expectedOutput: '0', isHidden: false },
      { id: '3', input: '[1,2,3,4,5]', expectedOutput: '-1', isHidden: true }
    ]
  },
  {
    id: '46',
    title: 'Recursive Multiply',
    slug: 'recursive-multiply',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Write a recursive function to multiply two positive integers without using the * operator (or / operator).

You can use addition, subtraction, and bit shifting, but you should minimize the number of those operations.`,
    examples: [
      { input: '8, 7', output: '56', explanation: '8 * 7 = 56' },
      { input: '5, 9', output: '45', explanation: '5 * 9 = 45' }
    ],
    constraints: ['No multiplication or division operators', 'Minimize additions'],
    hints: [
      { order: 1, content: 'Think about multiplication in binary: 8*7 = 8*(4+2+1) = 8*4 + 8*2 + 8*1.' },
      { order: 2, content: 'Use bit shifting to multiply by powers of 2.' },
      { order: 3, content: 'Recurse on the smaller number to minimize operations.' }
    ],
    testCases: [
      { id: '1', input: '8, 7', expectedOutput: '56', isHidden: false },
      { id: '2', input: '5, 9', expectedOutput: '45', isHidden: false },
      { id: '3', input: '0, 100', expectedOutput: '0', isHidden: true },
      { id: '4', input: '1, 1', expectedOutput: '1', isHidden: true }
    ]
  },
  {
    id: '47',
    title: 'Towers of Hanoi',
    slug: 'towers-of-hanoi',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `In the classic problem of the Towers of Hanoi, you have 3 towers and N disks of different sizes which can slide onto any tower.

The puzzle starts with disks sorted in ascending order of size from top to bottom (smallest at the top).

You have the following constraints:
- Only one disk can be moved at a time.
- A disk is slid off the top of one tower onto another tower.
- A disk cannot be placed on top of a smaller disk.

Write a program to move the disks from the first tower to the last using stacks.`,
    examples: [
      { input: 'n = 3', output: 'Move sequence to transfer all disks', explanation: 'Minimum 2^n - 1 = 7 moves' }
    ],
    constraints: ['Only move one disk at a time', 'Cannot place larger on smaller'],
    hints: [
      { order: 1, content: 'Think recursively: to move n disks from A to C, first move n-1 disks from A to B.' },
      { order: 2, content: 'Then move the bottom disk from A to C.' },
      { order: 3, content: 'Finally, move n-1 disks from B to C.' }
    ],
    testCases: [
      { id: '1', input: 'n=1', expectedOutput: '1 move', isHidden: false },
      { id: '2', input: 'n=2', expectedOutput: '3 moves', isHidden: false },
      { id: '3', input: 'n=3', expectedOutput: '7 moves', isHidden: true }
    ]
  },
  {
    id: '48',
    title: 'Permutations with Dups',
    slug: 'permutations-with-dups',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Write a method to compute all permutations of a string whose characters are not necessarily unique.

The list of permutations should not have duplicates.`,
    examples: [
      { input: '"aab"', output: '["aab", "aba", "baa"]', explanation: '3 unique permutations (not 6)' },
      { input: '"abc"', output: '["abc", "acb", "bac", "bca", "cab", "cba"]', explanation: 'All unique, same as without dups' }
    ],
    constraints: ['Characters may repeat', 'No duplicate permutations in output'],
    hints: [
      { order: 1, content: 'Count the frequency of each character.' },
      { order: 2, content: 'Build permutations by selecting each unique character as the first character.' },
      { order: 3, content: 'Recurse with the remaining characters (decrement count).' }
    ],
    testCases: [
      { id: '1', input: '"aab"', expectedOutput: '3 permutations', isHidden: false },
      { id: '2', input: '"abc"', expectedOutput: '6 permutations', isHidden: false },
      { id: '3', input: '"aaa"', expectedOutput: '1 permutation', isHidden: true }
    ]
  },
  {
    id: '49',
    title: 'Paint Fill',
    slug: 'paint-fill',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Implement the "paint fill" function that one might see on many image editing programs.

That is, given a screen (represented by a two-dimensional array of colors), a point, and a new color, fill in the surrounding area until the color changes from the original color.`,
    examples: [
      { input: 'screen, point(1,1), newColor=2', output: 'All connected cells of same color filled', explanation: 'Flood fill algorithm' }
    ],
    constraints: ['Fill connected cells of same original color', '4-directional connectivity'],
    hints: [
      { order: 1, content: 'This is a classic DFS/BFS flood fill problem.' },
      { order: 2, content: 'Start at the given point and recursively fill neighbors.' },
      { order: 3, content: 'Only fill if the cell has the original color.' }
    ],
    testCases: [
      { id: '1', input: '3x3 grid, center point', expectedOutput: 'filled region', isHidden: false },
      { id: '2', input: 'already target color', expectedOutput: 'no change', isHidden: false },
      { id: '3', input: 'entire grid same color', expectedOutput: 'all filled', isHidden: true }
    ]
  },
  {
    id: '50',
    title: 'Coins',
    slug: 'coins',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Given an infinite number of quarters (25 cents), dimes (10 cents), nickels (5 cents), and pennies (1 cent), write code to calculate the number of ways of representing n cents.`,
    examples: [
      { input: 'n = 10', output: '4', explanation: '10=10, 10=5+5, 10=5+1+1+1+1+1, 10=1+1+...+1' },
      { input: 'n = 5', output: '2', explanation: '5=5, 5=1+1+1+1+1' }
    ],
    constraints: ['Unlimited coins of each type', 'Count unique combinations (not permutations)'],
    hints: [
      { order: 1, content: 'Use dynamic programming with coin denominations.' },
      { order: 2, content: 'For each coin, decide how many to use and recurse on remainder.' },
      { order: 3, content: 'To avoid duplicates, only use coins >= current coin denomination.' }
    ],
    testCases: [
      { id: '1', input: '10', expectedOutput: '4', isHidden: false },
      { id: '2', input: '25', expectedOutput: '13', isHidden: false },
      { id: '3', input: '1', expectedOutput: '1', isHidden: true },
      { id: '4', input: '100', expectedOutput: '242', isHidden: true }
    ]
  },
  {
    id: '51',
    title: 'Eight Queens',
    slug: 'eight-queens',
    difficulty: 'HARD',
    category: 'Recursion and Dynamic Programming',
    description: `Write an algorithm to print all ways of arranging eight queens on an 8x8 chess board so that none of them share the same row, column, or diagonal.

In this case, "diagonal" means all diagonals, not just the two that bisect the board.`,
    examples: [
      { input: '8x8 board', output: '92 distinct solutions', explanation: 'Classic N-Queens problem' }
    ],
    constraints: ['No two queens on same row, column, or diagonal', 'Find all solutions'],
    hints: [
      { order: 1, content: 'Place queens row by row.' },
      { order: 2, content: 'For each row, try each column and check if it\'s safe.' },
      { order: 3, content: 'Use backtracking when you hit a dead end.' }
    ],
    testCases: [
      { id: '1', input: 'n=4', expectedOutput: '2 solutions', isHidden: false },
      { id: '2', input: 'n=8', expectedOutput: '92 solutions', isHidden: false },
      { id: '3', input: 'n=1', expectedOutput: '1 solution', isHidden: true }
    ]
  },
  {
    id: '52',
    title: 'Boolean Evaluation',
    slug: 'boolean-evaluation',
    difficulty: 'HARD',
    category: 'Recursion and Dynamic Programming',
    description: `Given a boolean expression consisting of the symbols 0 (false), 1 (true), & (AND), | (OR), and ^ (XOR), and a desired boolean result value, implement a function to count the number of ways of parenthesizing the expression such that it evaluates to result.`,
    examples: [
      { input: 'expression="1^0|0|1", result=false', output: '2', explanation: '1^((0|0)|1) and 1^(0|(0|1))' },
      { input: 'expression="0&0&0&1^1|0", result=true', output: '10', explanation: '10 ways to parenthesize' }
    ],
    constraints: ['Only 0, 1, &, |, ^ symbols', 'Count valid parenthesizations'],
    hints: [
      { order: 1, content: 'Split at each operator and recurse on left and right.' },
      { order: 2, content: 'Count ways to get true and false for each subexpression.' },
      { order: 3, content: 'Use memoization to avoid recomputation.' }
    ],
    testCases: [
      { id: '1', input: '"1^0|0|1", false', expectedOutput: '2', isHidden: false },
      { id: '2', input: '"0&0&0&1^1|0", true', expectedOutput: '10', isHidden: false },
      { id: '3', input: '"1", true', expectedOutput: '1', isHidden: true }
    ]
  },

  // Sorting and Searching
  {
    id: '53',
    title: 'Group Anagrams',
    slug: 'group-anagrams',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `Write a method to sort an array of strings so that all the anagrams are next to each other.`,
    examples: [
      { input: '["eat", "tea", "tan", "ate", "nat", "bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]', explanation: 'Anagrams grouped together' }
    ],
    constraints: ['Group anagrams together', 'Order within groups doesn\'t matter'],
    hints: [
      { order: 1, content: 'Two strings are anagrams if their sorted characters are equal.' },
      { order: 2, content: 'Use a hash map with sorted string as key.' },
      { order: 3, content: 'Or use a custom comparator that compares sorted versions.' }
    ],
    testCases: [
      { id: '1', input: '["eat","tea","tan","ate","nat","bat"]', expectedOutput: 'grouped anagrams', isHidden: false },
      { id: '2', input: '[""]', expectedOutput: '[[""]]', isHidden: false },
      { id: '3', input: '["a"]', expectedOutput: '[["a"]]', isHidden: true }
    ]
  },
  {
    id: '54',
    title: 'Sparse Search',
    slug: 'sparse-search',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `Given a sorted array of strings that is interspersed with empty strings, write a method to find the location of a given string.`,
    examples: [
      { input: '["at", "", "", "", "ball", "", "", "car", "", "", "dad", ""], target="ball"', output: '4', explanation: 'ball is at index 4' },
      { input: '["at", "", "", "", "ball"], target="be"', output: '-1', explanation: 'be not found' }
    ],
    constraints: ['Array is sorted', 'Contains empty strings interspersed'],
    hints: [
      { order: 1, content: 'Modify binary search to handle empty strings.' },
      { order: 2, content: 'If mid is empty, find the nearest non-empty string.' },
      { order: 3, content: 'Move left or right based on comparison.' }
    ],
    testCases: [
      { id: '1', input: '["at","","","","ball","","","car"], "ball"', expectedOutput: '4', isHidden: false },
      { id: '2', input: '["at","","","","ball"], "be"', expectedOutput: '-1', isHidden: false },
      { id: '3', input: '["","","",""], "a"', expectedOutput: '-1', isHidden: true }
    ]
  },
  {
    id: '55',
    title: 'Sorted Matrix Search',
    slug: 'sorted-matrix-search',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `Given an M x N matrix in which each row and each column is sorted in ascending order, write a method to find an element.`,
    examples: [
      { input: 'matrix=[[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target=5', output: 'true (at [1,1])', explanation: 'Found at row 1, column 1' },
      { input: 'matrix=[[1,4,7,11],[2,5,8,12]], target=20', output: 'false', explanation: 'Not in matrix' }
    ],
    constraints: ['Rows and columns are sorted', 'Find efficiently'],
    hints: [
      { order: 1, content: 'Start from top-right or bottom-left corner.' },
      { order: 2, content: 'If current > target, move left. If current < target, move down.' },
      { order: 3, content: 'This eliminates a row or column each step.' }
    ],
    testCases: [
      { id: '1', input: '[[1,4,7],[2,5,8],[3,6,9]], 5', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '[[1,4,7],[2,5,8],[3,6,9]], 10', expectedOutput: 'false', isHidden: false },
      { id: '3', input: '[[1]], 1', expectedOutput: 'true', isHidden: true }
    ]
  },
  {
    id: '56',
    title: 'Peaks and Valleys',
    slug: 'peaks-and-valleys',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `In an array of integers, a "peak" is an element which is greater than or equal to the adjacent integers and a "valley" is an element which is less than or equal to the adjacent integers.

For example, in the array [5, 8, 6, 2, 3, 4, 6], {8, 6} are peaks and {5, 2} are valleys.

Given an array of integers, sort the array into an alternating sequence of peaks and valleys.`,
    examples: [
      { input: '[5, 3, 1, 2, 3]', output: '[5, 1, 3, 2, 3] (or similar)', explanation: 'Alternating peak-valley-peak-valley' }
    ],
    constraints: ['Alternating peaks and valleys', 'Any valid arrangement is acceptable'],
    hints: [
      { order: 1, content: 'Sort the array, then swap adjacent pairs.' },
      { order: 2, content: 'Or iterate and fix violations by swapping with larger neighbor.' },
      { order: 3, content: 'Focus on even indices being peaks (or valleys).' }
    ],
    testCases: [
      { id: '1', input: '[5,3,1,2,3]', expectedOutput: 'valid peak-valley sequence', isHidden: false },
      { id: '2', input: '[1,2,3,4,5]', expectedOutput: 'valid peak-valley sequence', isHidden: false },
      { id: '3', input: '[1]', expectedOutput: '[1]', isHidden: true }
    ]
  },

  // Moderate Problems (Chapter 16)
  {
    id: '57',
    title: 'Number Swapper',
    slug: 'number-swapper',
    difficulty: 'EASY',
    category: 'Moderate Problems',
    description: `Write a function to swap two numbers in place (that is, without temporary variables).`,
    examples: [
      { input: 'a = 5, b = 9', output: 'a = 9, b = 5', explanation: 'Values swapped without temp variable' }
    ],
    constraints: ['No temporary variables', 'In-place swap'],
    hints: [
      { order: 1, content: 'Use XOR: a = a ^ b, b = a ^ b, a = a ^ b.' },
      { order: 2, content: 'Or use arithmetic: a = a + b, b = a - b, a = a - b.' },
      { order: 3, content: 'Be careful of overflow with arithmetic approach.' }
    ],
    testCases: [
      { id: '1', input: '5, 9', expectedOutput: '9, 5', isHidden: false },
      { id: '2', input: '0, 0', expectedOutput: '0, 0', isHidden: false },
      { id: '3', input: '-1, 1', expectedOutput: '1, -1', isHidden: true }
    ]
  },
  {
    id: '58',
    title: 'Word Frequencies',
    slug: 'word-frequencies',
    difficulty: 'EASY',
    category: 'Moderate Problems',
    description: `Design a method to find the frequency of occurrences of any given word in a book.

What if we were running this algorithm multiple times?`,
    examples: [
      { input: 'book text, word="the"', output: 'count of "the"', explanation: 'Count occurrences' }
    ],
    constraints: ['Case-insensitive', 'For multiple queries, preprocess'],
    hints: [
      { order: 1, content: 'Single query: iterate and count.' },
      { order: 2, content: 'Multiple queries: build a hash map of word -> count.' },
      { order: 3, content: 'Consider case sensitivity and punctuation.' }
    ],
    testCases: [
      { id: '1', input: '"the cat and the dog", "the"', expectedOutput: '2', isHidden: false },
      { id: '2', input: '"hello world", "foo"', expectedOutput: '0', isHidden: false },
      { id: '3', input: '"The THE the", "the"', expectedOutput: '3', isHidden: true }
    ]
  },
  {
    id: '59',
    title: 'Factorial Zeros',
    slug: 'factorial-zeros',
    difficulty: 'MEDIUM',
    category: 'Moderate Problems',
    description: `Write an algorithm which computes the number of trailing zeros in n factorial.`,
    examples: [
      { input: 'n = 10', output: '2', explanation: '10! = 3628800 has 2 trailing zeros' },
      { input: 'n = 25', output: '6', explanation: '25! has 6 trailing zeros' }
    ],
    constraints: ['Count trailing zeros', 'Don\'t compute factorial directly'],
    hints: [
      { order: 1, content: 'Trailing zeros come from factors of 10 = 2 * 5.' },
      { order: 2, content: 'There are always more 2s than 5s, so count 5s.' },
      { order: 3, content: 'Count multiples of 5, 25, 125, etc.' }
    ],
    testCases: [
      { id: '1', input: '10', expectedOutput: '2', isHidden: false },
      { id: '2', input: '25', expectedOutput: '6', isHidden: false },
      { id: '3', input: '100', expectedOutput: '24', isHidden: true }
    ]
  },
  {
    id: '60',
    title: 'Contiguous Sequence',
    slug: 'contiguous-sequence',
    difficulty: 'MEDIUM',
    category: 'Moderate Problems',
    description: `You are given an array of integers (both positive and negative). Find the contiguous sequence with the largest sum. Return the sum.`,
    examples: [
      { input: '[2, -8, 3, -2, 4, -10]', output: '5', explanation: 'Subarray [3, -2, 4] has sum 5' },
      { input: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6', explanation: 'Subarray [4, -1, 2, 1] has sum 6' }
    ],
    constraints: ['Find maximum subarray sum', 'Can be all negative'],
    hints: [
      { order: 1, content: 'This is the classic Kadane\'s algorithm.' },
      { order: 2, content: 'Track current sum and max sum.' },
      { order: 3, content: 'Reset current sum when it goes negative.' }
    ],
    testCases: [
      { id: '1', input: '[2,-8,3,-2,4,-10]', expectedOutput: '5', isHidden: false },
      { id: '2', input: '[-2,1,-3,4,-1,2,1,-5,4]', expectedOutput: '6', isHidden: false },
      { id: '3', input: '[-1,-2,-3]', expectedOutput: '-1', isHidden: true }
    ]
  },

  // ========== MORE MODERATE PROBLEMS (Chapter 16) ==========
  {
    id: '61',
    title: 'Tic Tac Win',
    slug: 'tic-tac-win',
    difficulty: 'MEDIUM',
    category: 'Moderate Problems',
    description: `Design an algorithm to figure out if someone has won a game of tic-tac-toe.`,
    examples: [
      { input: '[["X","X","X"],["O","O","-"],["-","-","-"]]', output: '"X"', explanation: 'X wins with top row' },
      { input: '[["X","O","X"],["O","O","X"],["X","X","O"]]', output: 'null', explanation: 'No winner' }
    ],
    constraints: ['3x3 board', 'Check rows, columns, diagonals'],
    hints: [
      { order: 1, content: 'Check all 8 winning combinations: 3 rows, 3 columns, 2 diagonals.' },
      { order: 2, content: 'Consider generalizing to NxN board.' },
      { order: 3, content: 'For NxN, think about incrementing/decrementing counters.' }
    ],
    testCases: [
      { id: '1', input: '[["X","X","X"],["O","O","-"],["-","-","-"]]', expectedOutput: '"X"', isHidden: false },
      { id: '2', input: '[["X","O","-"],["X","O","-"],["X","-","-"]]', expectedOutput: '"X"', isHidden: false },
      { id: '3', input: '[["X","O","X"],["O","X","O"],["O","-","X"]]', expectedOutput: '"X"', isHidden: true }
    ]
  },
  {
    id: '62',
    title: 'English Int',
    slug: 'english-int',
    difficulty: 'HARD',
    category: 'Moderate Problems',
    description: `Given any integer, print an English phrase that describes the integer (e.g., "One Thousand, Two Hundred Thirty Four").`,
    examples: [
      { input: '1234', output: '"One Thousand Two Hundred Thirty Four"', explanation: 'Convert number to words' },
      { input: '-50', output: '"Negative Fifty"', explanation: 'Handle negative numbers' }
    ],
    constraints: ['Handle negative numbers', 'Handle zero', 'Handle up to billions'],
    hints: [
      { order: 1, content: 'Break into chunks of 3 digits.' },
      { order: 2, content: 'Handle each chunk separately with appropriate suffix (thousand, million, etc).' },
      { order: 3, content: 'Watch out for edge cases: 0, teens, etc.' }
    ],
    testCases: [
      { id: '1', input: '1234', expectedOutput: '"One Thousand Two Hundred Thirty Four"', isHidden: false },
      { id: '2', input: '0', expectedOutput: '"Zero"', isHidden: false },
      { id: '3', input: '1000000', expectedOutput: '"One Million"', isHidden: true }
    ]
  },
  {
    id: '63',
    title: 'Operations',
    slug: 'operations',
    difficulty: 'HARD',
    category: 'Moderate Problems',
    description: `Write methods to implement the multiply, subtract, and divide operations for integers. The results of all of these are integers. Use only the add operator.`,
    examples: [
      { input: 'subtract(7, 4)', output: '3', explanation: 'Use negation and addition' },
      { input: 'multiply(3, 4)', output: '12', explanation: 'Repeated addition' }
    ],
    constraints: ['Only use addition', 'Handle negative numbers', 'Division truncates'],
    hints: [
      { order: 1, content: 'To subtract, add the negative.' },
      { order: 2, content: 'To get negative, add -1 repeatedly.' },
      { order: 3, content: 'Multiply is repeated addition. Divide is repeated subtraction.' }
    ],
    testCases: [
      { id: '1', input: 'subtract(7,4)', expectedOutput: '3', isHidden: false },
      { id: '2', input: 'multiply(3,4)', expectedOutput: '12', isHidden: false },
      { id: '3', input: 'divide(10,3)', expectedOutput: '3', isHidden: true }
    ]
  },
  {
    id: '64',
    title: 'Living People',
    slug: 'living-people',
    difficulty: 'MEDIUM',
    category: 'Moderate Problems',
    description: `Given a list of people with their birth and death years, implement a method to compute the year with the most number of people alive. All people were born between 1900 and 2000 (inclusive). If a person was alive during any portion of that year, they should be included.`,
    examples: [
      { input: '[{birth:1900,death:1950},{birth:1940,death:1980},{birth:1945,death:1990}]', output: '1945', explanation: 'Most people alive' }
    ],
    constraints: ['Years between 1900-2000', 'Include birth and death years'],
    hints: [
      { order: 1, content: 'Brute force: count living people for each year.' },
      { order: 2, content: 'Optimize: track changes (+1 at birth, -1 after death).' },
      { order: 3, content: 'Running sum to find max.' }
    ],
    testCases: [
      { id: '1', input: '[{b:1900,d:1950},{b:1940,d:1980}]', expectedOutput: '1940', isHidden: false },
      { id: '2', input: '[{b:1980,d:1990}]', expectedOutput: '1980', isHidden: false },
      { id: '3', input: '[{b:1950,d:1960},{b:1955,d:1965},{b:1958,d:1970}]', expectedOutput: '1958', isHidden: true }
    ]
  },
  {
    id: '65',
    title: 'Diving Board',
    slug: 'diving-board',
    difficulty: 'EASY',
    category: 'Moderate Problems',
    description: `You are building a diving board by placing a bunch of planks of wood end-to-end. There are two types of planks, one of length shorter and one of length longer. You must use exactly K planks of wood. Write a method to generate all possible lengths for the diving board.`,
    examples: [
      { input: 'k=3, shorter=1, longer=2', output: '[3,4,5,6]', explanation: '3 short, 2s+1l, 1s+2l, 3 long' }
    ],
    constraints: ['Exactly k planks', 'Return unique lengths'],
    hints: [
      { order: 1, content: 'Each length = i*shorter + (k-i)*longer for i from 0 to k.' },
      { order: 2, content: 'If shorter == longer, only one possible length.' },
      { order: 3, content: 'O(k) possible lengths.' }
    ],
    testCases: [
      { id: '1', input: 'k=3,s=1,l=2', expectedOutput: '[3,4,5,6]', isHidden: false },
      { id: '2', input: 'k=1,s=5,l=10', expectedOutput: '[5,10]', isHidden: false },
      { id: '3', input: 'k=5,s=2,l=2', expectedOutput: '[10]', isHidden: true }
    ]
  },
  {
    id: '66',
    title: 'XML Encoding',
    slug: 'xml-encoding',
    difficulty: 'MEDIUM',
    category: 'Moderate Problems',
    description: `Since XML is very verbose, you are given a way of encoding it where each tag gets mapped to a pre-defined integer value. The language/grammar is as follows: Element --> Tag Attributes END Children END. Write code to print the encoded version of an XML element.`,
    examples: [
      { input: '<family lastName="McDowell"><person firstName="Gayle">Some Message</person></family>', output: '1 4 McDowell 0 2 3 Gayle 0 Some Message 0 0', explanation: 'Tags mapped to integers' }
    ],
    constraints: ['Map tags to integers', 'Handle attributes and children'],
    hints: [
      { order: 1, content: 'Use recursion to handle nested elements.' },
      { order: 2, content: 'Print tag code, then attributes, then 0, then children, then 0.' }
    ],
    testCases: [
      { id: '1', input: '<tag>text</tag>', expectedOutput: '1 0 text 0', isHidden: false },
      { id: '2', input: '<a><b></b></a>', expectedOutput: '1 0 2 0 0 0', isHidden: true }
    ]
  },
  {
    id: '67',
    title: 'Bisect Squares',
    slug: 'bisect-squares',
    difficulty: 'MEDIUM',
    category: 'Moderate Problems',
    description: `Given two squares on a two-dimensional plane, find a line that would cut these two squares in half. Assume that the top and the bottom sides of the square run parallel to the x-axis.`,
    examples: [
      { input: 'square1={center:(0,0),size:2}, square2={center:(4,4),size:2}', output: 'line through centers', explanation: 'Line through centers bisects both' }
    ],
    constraints: ['Squares axis-aligned', 'Line must bisect both'],
    hints: [
      { order: 1, content: 'A line through the center of a square bisects it.' },
      { order: 2, content: 'Line through both centers bisects both squares.' },
      { order: 3, content: 'Handle vertical line case (infinite slope).' }
    ],
    testCases: [
      { id: '1', input: 's1={(0,0),2},s2={(4,0),2}', expectedOutput: 'y=0', isHidden: false },
      { id: '2', input: 's1={(0,0),2},s2={(0,4),2}', expectedOutput: 'x=0', isHidden: true }
    ]
  },

  // ========== HARD PROBLEMS (Chapter 17) ==========
  {
    id: '68',
    title: 'Add Without Plus',
    slug: 'add-without-plus',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Write a function that adds two numbers. You should not use + or any arithmetic operators.`,
    examples: [
      { input: 'a=5, b=3', output: '8', explanation: 'Use bit manipulation' },
      { input: 'a=-1, b=1', output: '0', explanation: 'Handle negative numbers' }
    ],
    constraints: ['No arithmetic operators', 'Handle negative numbers'],
    hints: [
      { order: 1, content: 'Think about how binary addition works.' },
      { order: 2, content: 'XOR gives sum without carry. AND + shift gives carry.' },
      { order: 3, content: 'Repeat until no carry.' }
    ],
    testCases: [
      { id: '1', input: '5,3', expectedOutput: '8', isHidden: false },
      { id: '2', input: '-1,1', expectedOutput: '0', isHidden: false },
      { id: '3', input: '100,200', expectedOutput: '300', isHidden: true }
    ]
  },
  {
    id: '69',
    title: 'Shuffle',
    slug: 'shuffle',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `Write a method to shuffle a deck of cards. It must be a perfect shuffle—in other words, each of the 52! permutations of the deck has to be equally likely.`,
    examples: [
      { input: '[1,2,3,4,5]', output: '[3,1,5,2,4]', explanation: 'Random permutation' }
    ],
    constraints: ['Equal probability for all permutations', 'In-place preferred'],
    hints: [
      { order: 1, content: 'Fisher-Yates shuffle algorithm.' },
      { order: 2, content: 'For each position i, swap with random position from i to n-1.' },
      { order: 3, content: 'Think about why this gives uniform distribution.' }
    ],
    testCases: [
      { id: '1', input: '[1,2,3]', expectedOutput: 'permutation of [1,2,3]', isHidden: false },
      { id: '2', input: '[1]', expectedOutput: '[1]', isHidden: true }
    ]
  },
  {
    id: '70',
    title: 'Random Set',
    slug: 'random-set',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `Write a method to randomly generate a set of m integers from an array of size n. Each element must have equal probability of being chosen.`,
    examples: [
      { input: '[1,2,3,4,5], m=3', output: '[2,4,1]', explanation: 'Random subset of size 3' }
    ],
    constraints: ['Equal probability', 'Subset of size m'],
    hints: [
      { order: 1, content: 'Similar to shuffle - partially shuffle first m elements.' },
      { order: 2, content: 'Reservoir sampling also works.' },
      { order: 3, content: 'Probability analysis: m/n for each element.' }
    ],
    testCases: [
      { id: '1', input: '[1,2,3,4,5],2', expectedOutput: 'subset of size 2', isHidden: false },
      { id: '2', input: '[1],1', expectedOutput: '[1]', isHidden: true }
    ]
  },
  {
    id: '71',
    title: 'Missing Number',
    slug: 'missing-number-hard',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `An array A contains all the integers from 0 to n, except for one number which is missing. You cannot access an entire integer in A with a single operation. The elements of A are represented in binary. The only operation available is "fetch the jth bit of A[i]," which takes constant time. Write code to find the missing integer in O(n) time.`,
    examples: [
      { input: 'A contains [0,1,3,4,5] (missing 2)', output: '2', explanation: 'Find missing by bit analysis' }
    ],
    constraints: ['Can only access individual bits', 'O(n) time'],
    hints: [
      { order: 1, content: 'Look at LSB first. Count 0s and 1s.' },
      { order: 2, content: 'If n is even, equal 0s and 1s. Removing one changes balance.' },
      { order: 3, content: 'Recursively determine each bit.' }
    ],
    testCases: [
      { id: '1', input: '[0,1,3]', expectedOutput: '2', isHidden: false },
      { id: '2', input: '[1,2,3,4,5]', expectedOutput: '0', isHidden: true }
    ]
  },
  {
    id: '72',
    title: 'Letters and Numbers',
    slug: 'letters-and-numbers',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given an array filled with letters and numbers, find the longest subarray with an equal number of letters and numbers.`,
    examples: [
      { input: '["a","1","b","2","c","3","d"]', output: '["a","1","b","2","c","3"]', explanation: 'Longest balanced subarray' }
    ],
    constraints: ['Equal letters and numbers', 'Longest subarray'],
    hints: [
      { order: 1, content: 'Transform: letters=+1, numbers=-1. Find longest subarray with sum 0.' },
      { order: 2, content: 'Track running sum and first occurrence of each sum.' },
      { order: 3, content: 'Same sum at two indices means zero sum between them.' }
    ],
    testCases: [
      { id: '1', input: '["a","1","b","2"]', expectedOutput: '["a","1","b","2"]', isHidden: false },
      { id: '2', input: '["a","a","1"]', expectedOutput: '["a","1"]', isHidden: true }
    ]
  },
  {
    id: '73',
    title: 'Count of 2s',
    slug: 'count-of-2s',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Write a method to count the number of 2s that appear in all the numbers between 0 and n (inclusive).`,
    examples: [
      { input: 'n = 25', output: '9', explanation: '2,12,20,21,22(x2),23,24,25 = 9 twos' }
    ],
    constraints: ['Count digit 2 in all numbers 0 to n'],
    hints: [
      { order: 1, content: 'Analyze each digit position separately.' },
      { order: 2, content: 'For each position, count how many 2s appear.' },
      { order: 3, content: 'Consider ranges: if digit is <2, =2, or >2.' }
    ],
    testCases: [
      { id: '1', input: '25', expectedOutput: '9', isHidden: false },
      { id: '2', input: '10', expectedOutput: '1', isHidden: false },
      { id: '3', input: '100', expectedOutput: '20', isHidden: true }
    ]
  },
  {
    id: '74',
    title: 'Baby Names',
    slug: 'baby-names',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `Each year, the government releases a list of the 10000 most common baby names and their frequencies. Some names have multiple spellings which should be combined. Given two lists (names with frequencies, and synonym pairs), return a new list where synonymous names are combined.`,
    examples: [
      { input: 'names={John:15,Jon:12,Chris:13}, synonyms={(John,Jon)}', output: '{John:27,Chris:13}', explanation: 'Combine synonyms' }
    ],
    constraints: ['Union-find for synonyms', 'Combine frequencies'],
    hints: [
      { order: 1, content: 'Use Union-Find to group synonyms.' },
      { order: 2, content: 'Sum frequencies for each group.' },
      { order: 3, content: 'Pick any name as representative.' }
    ],
    testCases: [
      { id: '1', input: '{John:15,Jon:12},[(John,Jon)]', expectedOutput: '{John:27}', isHidden: false },
      { id: '2', input: '{A:5,B:10,C:15},[]', expectedOutput: '{A:5,B:10,C:15}', isHidden: true }
    ]
  },
  {
    id: '75',
    title: 'Circus Tower',
    slug: 'circus-tower',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `A circus is designing a tower routine where people stand atop one another. For practical and aesthetic reasons, each person must be both shorter and lighter than the person below. Given heights and weights, compute the largest possible number of people in the tower.`,
    examples: [
      { input: '[(65,100),(70,150),(56,90),(75,190)]', output: '3', explanation: 'Longest increasing subsequence on sorted input' }
    ],
    constraints: ['Both height and weight must be strictly increasing'],
    hints: [
      { order: 1, content: 'Sort by one dimension.' },
      { order: 2, content: 'Find longest increasing subsequence on the other dimension.' },
      { order: 3, content: 'This is a variant of LIS problem.' }
    ],
    testCases: [
      { id: '1', input: '[(65,100),(70,150),(56,90)]', expectedOutput: '2', isHidden: false },
      { id: '2', input: '[(1,1),(2,2),(3,3),(4,4)]', expectedOutput: '4', isHidden: true }
    ]
  },
  {
    id: '76',
    title: 'Kth Multiple',
    slug: 'kth-multiple',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `Design an algorithm to find the kth number such that the only prime factors are 3, 5, and 7. Note that 3, 5, and 7 do not have to be factors, but it should not have any other prime factors.`,
    examples: [
      { input: 'k = 5', output: '9', explanation: 'Sequence: 1,3,5,7,9,15,21,...' },
      { input: 'k = 1', output: '1', explanation: 'First element is 1' }
    ],
    constraints: ['Only factors 3,5,7', 'Find kth such number'],
    hints: [
      { order: 1, content: 'Each number is previous * 3, * 5, or * 7.' },
      { order: 2, content: 'Use three queues for multiples of 3, 5, 7.' },
      { order: 3, content: 'Take minimum and add new multiples.' }
    ],
    testCases: [
      { id: '1', input: '1', expectedOutput: '1', isHidden: false },
      { id: '2', input: '5', expectedOutput: '9', isHidden: false },
      { id: '3', input: '10', expectedOutput: '35', isHidden: true }
    ]
  },
  {
    id: '77',
    title: 'Majority Element',
    slug: 'majority-element',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `A majority element is an element that makes up more than half of the items in an array. Given a positive integers array, find the majority element. If there is no majority element, return -1.`,
    examples: [
      { input: '[1,2,5,9,5,9,5,5,5]', output: '5', explanation: '5 appears 5 times out of 9' },
      { input: '[1,2,3]', output: '-1', explanation: 'No majority element' }
    ],
    constraints: ['More than n/2 occurrences', 'O(n) time, O(1) space possible'],
    hints: [
      { order: 1, content: 'Boyer-Moore Voting Algorithm.' },
      { order: 2, content: 'Track candidate and count.' },
      { order: 3, content: 'Verify candidate at the end.' }
    ],
    testCases: [
      { id: '1', input: '[1,2,5,9,5,9,5,5,5]', expectedOutput: '5', isHidden: false },
      { id: '2', input: '[1,2,3]', expectedOutput: '-1', isHidden: false },
      { id: '3', input: '[3,3,3,3,2,2,2]', expectedOutput: '3', isHidden: true }
    ]
  },
  {
    id: '78',
    title: 'Word Transformer',
    slug: 'word-transformer',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given two words of equal length and a dictionary of valid words, find a transformation sequence from the first to the second where each step changes one letter and results in a valid word.`,
    examples: [
      { input: 'start="DAMP", end="LIKE", dict=[DAMP,LAMP,LIMP,LIME,LIKE]', output: '[DAMP,LAMP,LIMP,LIME,LIKE]', explanation: 'Change one letter at a time' }
    ],
    constraints: ['Change one letter per step', 'Each intermediate must be valid'],
    hints: [
      { order: 1, content: 'BFS from start word.' },
      { order: 2, content: 'Neighbors are words differing by one letter.' },
      { order: 3, content: 'Precompute wildcard patterns for efficiency.' }
    ],
    testCases: [
      { id: '1', input: 'CAT,DOG,[CAT,COT,COG,DOG]', expectedOutput: '[CAT,COT,COG,DOG]', isHidden: false },
      { id: '2', input: 'HIT,COG,[HIT,HOT,DOT,DOG,COG]', expectedOutput: '[HIT,HOT,DOT,DOG,COG]', isHidden: true }
    ]
  },
  {
    id: '79',
    title: 'Shortest Supersequence',
    slug: 'shortest-supersequence',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given an array of integers (big array) and a shorter array (small array), find the shortest subarray in the big array that contains all elements of the small array. The items can appear in any order.`,
    examples: [
      { input: 'big=[7,5,9,0,2,1,3,5,7,9,1,1,5,8,8,9,7], small=[1,5,9]', output: '[7,10]', explanation: 'Subarray from index 7 to 10' }
    ],
    constraints: ['Contains all elements of small array', 'Shortest such subarray'],
    hints: [
      { order: 1, content: 'Sliding window technique.' },
      { order: 2, content: 'Track count of each required element in window.' },
      { order: 3, content: 'Shrink window when all elements found.' }
    ],
    testCases: [
      { id: '1', input: '[1,2,3,4,5],[2,4]', expectedOutput: '[1,3]', isHidden: false },
      { id: '2', input: '[1,1,1,2],[1,2]', expectedOutput: '[2,3]', isHidden: true }
    ]
  },
  {
    id: '80',
    title: 'Longest Word',
    slug: 'longest-word',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given a list of words, write a program to find the longest word made of other words in the list.`,
    examples: [
      { input: '["cat","banana","dog","nana","walk","walker","dogwalker"]', output: '"dogwalker"', explanation: 'Made of "dog" + "walker"' }
    ],
    constraints: ['Must be made of other words in list', 'Longest such word'],
    hints: [
      { order: 1, content: 'Sort by length descending.' },
      { order: 2, content: 'For each word, check if it can be built from others.' },
      { order: 3, content: 'Use recursion with memoization.' }
    ],
    testCases: [
      { id: '1', input: '["cat","cats","dog","dogcat"]', expectedOutput: '"dogcat"', isHidden: false },
      { id: '2', input: '["a","b","ab","abc"]', expectedOutput: '"ab"', isHidden: true }
    ]
  },

  // ========== MORE BIT MANIPULATION (Chapter 5) ==========
  {
    id: '81',
    title: 'Binary to String',
    slug: 'binary-to-string',
    difficulty: 'MEDIUM',
    category: 'Bit Manipulation',
    description: `Given a real number between 0 and 1 (e.g., 0.72) that is passed in as a double, print the binary representation. If the number cannot be represented accurately in binary with at most 32 characters, print "ERROR".`,
    examples: [
      { input: '0.5', output: '"0.1"', explanation: '0.5 = 1/2 = 0.1 in binary' },
      { input: '0.25', output: '"0.01"', explanation: '0.25 = 1/4 = 0.01 in binary' }
    ],
    constraints: ['Between 0 and 1', 'Max 32 characters'],
    hints: [
      { order: 1, content: 'Multiply by 2 and check if >= 1.' },
      { order: 2, content: 'If >= 1, append 1 and subtract 1. Otherwise append 0.' },
      { order: 3, content: 'Stop when number is 0 or exceeds 32 bits.' }
    ],
    testCases: [
      { id: '1', input: '0.5', expectedOutput: '"0.1"', isHidden: false },
      { id: '2', input: '0.75', expectedOutput: '"0.11"', isHidden: false },
      { id: '3', input: '0.333', expectedOutput: '"ERROR"', isHidden: true }
    ]
  },
  {
    id: '82',
    title: 'Next Number',
    slug: 'next-number',
    difficulty: 'HARD',
    category: 'Bit Manipulation',
    description: `Given a positive integer, print the next smallest and the next largest number that have the same number of 1 bits in their binary representation.`,
    examples: [
      { input: '6 (110)', output: 'next=9(1001), prev=5(101)', explanation: 'Same number of 1s' },
      { input: '13 (1101)', output: 'next=14(1110), prev=11(1011)', explanation: 'Three 1s in each' }
    ],
    constraints: ['Positive integer', 'Same number of 1 bits'],
    hints: [
      { order: 1, content: 'For next: find rightmost 0 with 1s to its right, flip it.' },
      { order: 2, content: 'Move all 1s to the right to be as small as possible.' },
      { order: 3, content: 'For prev: find rightmost 1 with 0s to its right.' }
    ],
    testCases: [
      { id: '1', input: '6', expectedOutput: '{next:9,prev:5}', isHidden: false },
      { id: '2', input: '13', expectedOutput: '{next:14,prev:11}', isHidden: false },
      { id: '3', input: '8', expectedOutput: '{next:16,prev:4}', isHidden: true }
    ]
  },
  {
    id: '83',
    title: 'Debugger',
    slug: 'debugger',
    difficulty: 'EASY',
    category: 'Bit Manipulation',
    description: `Explain what the following code does: ((n & (n-1)) == 0).`,
    examples: [
      { input: 'n = 8 (1000)', output: 'true', explanation: '8 & 7 = 1000 & 0111 = 0' },
      { input: 'n = 6 (110)', output: 'false', explanation: '6 & 5 = 110 & 101 = 100 ≠ 0' }
    ],
    constraints: ['Understand bit manipulation'],
    hints: [
      { order: 1, content: 'What does n-1 look like in binary?' },
      { order: 2, content: 'n-1 flips all bits after rightmost 1, including it.' },
      { order: 3, content: 'This checks if n is a power of 2 (or 0).' }
    ],
    testCases: [
      { id: '1', input: '8', expectedOutput: 'true', isHidden: false },
      { id: '2', input: '6', expectedOutput: 'false', isHidden: false },
      { id: '3', input: '16', expectedOutput: 'true', isHidden: true }
    ]
  },
  {
    id: '84',
    title: 'Draw Line',
    slug: 'draw-line',
    difficulty: 'HARD',
    category: 'Bit Manipulation',
    description: `A monochrome screen is stored as a single array of bytes, allowing eight consecutive pixels to be stored in one byte. The screen has width w, where w is divisible by 8. Implement a function to draw a horizontal line from (x1, y) to (x2, y).`,
    examples: [
      { input: 'screen, width=32, x1=2, x2=29, y=1', output: 'modified screen array', explanation: 'Set bits from x1 to x2 on row y' }
    ],
    constraints: ['Width divisible by 8', 'Modify array in place'],
    hints: [
      { order: 1, content: 'Find the byte containing x1 and x2.' },
      { order: 2, content: 'Set full bytes between them to 0xFF.' },
      { order: 3, content: 'Handle partial bytes at ends with masks.' }
    ],
    testCases: [
      { id: '1', input: 'w=8,x1=0,x2=7,y=0', expectedOutput: '[0xFF]', isHidden: false },
      { id: '2', input: 'w=16,x1=2,x2=13,y=0', expectedOutput: '[0x3F,0xFC]', isHidden: true }
    ]
  },

  // ========== MORE OBJECT-ORIENTED DESIGN (Chapter 7) ==========
  {
    id: '85',
    title: 'Deck of Cards',
    slug: 'deck-of-cards',
    difficulty: 'MEDIUM',
    category: 'Object-Oriented Design',
    description: `Design the data structures for a generic deck of cards. Explain how you would subclass the data structures to implement blackjack.`,
    examples: [
      { input: 'Create deck, shuffle, deal', output: 'Card objects with suit and value', explanation: 'OOP design for cards' }
    ],
    constraints: ['Generic deck', 'Extensible for different games'],
    hints: [
      { order: 1, content: 'Card class with suit and value.' },
      { order: 2, content: 'Deck class with shuffle and deal methods.' },
      { order: 3, content: 'Hand class to hold cards for a player.' }
    ],
    testCases: [
      { id: '1', input: 'deck.deal()', expectedOutput: 'Card object', isHidden: false },
      { id: '2', input: 'deck.shuffle()', expectedOutput: 'shuffled deck', isHidden: false }
    ]
  },
  {
    id: '86',
    title: 'Call Center',
    slug: 'call-center',
    difficulty: 'MEDIUM',
    category: 'Object-Oriented Design',
    description: `Imagine you have a call center with three levels of employees: respondent, manager, and director. An incoming call must be first allocated to a free respondent. If the respondent can't handle the call, they must escalate to a manager. Design the classes and data structures for this problem.`,
    examples: [
      { input: 'dispatchCall()', output: 'assigns to available employee', explanation: 'Route calls appropriately' }
    ],
    constraints: ['Three employee levels', 'Escalation support'],
    hints: [
      { order: 1, content: 'Employee base class with subclasses.' },
      { order: 2, content: 'Call class with escalate method.' },
      { order: 3, content: 'CallCenter manages queues for each level.' }
    ],
    testCases: [
      { id: '1', input: 'dispatchCall()', expectedOutput: 'call assigned', isHidden: false },
      { id: '2', input: 'escalateCall()', expectedOutput: 'escalated to manager', isHidden: false }
    ]
  },
  {
    id: '87',
    title: 'Jukebox',
    slug: 'jukebox',
    difficulty: 'MEDIUM',
    category: 'Object-Oriented Design',
    description: `Design a musical jukebox using object-oriented principles.`,
    examples: [
      { input: 'select song, play', output: 'plays selected song', explanation: 'Jukebox functionality' }
    ],
    constraints: ['Play songs', 'Queue management', 'Payment optional'],
    hints: [
      { order: 1, content: 'Song, Playlist, Queue classes.' },
      { order: 2, content: 'Jukebox manages current song and queue.' },
      { order: 3, content: 'User interface for selection.' }
    ],
    testCases: [
      { id: '1', input: 'playSong(song)', expectedOutput: 'song playing', isHidden: false },
      { id: '2', input: 'addToQueue(song)', expectedOutput: 'song queued', isHidden: false }
    ]
  },
  {
    id: '88',
    title: 'Parking Lot',
    slug: 'parking-lot',
    difficulty: 'MEDIUM',
    category: 'Object-Oriented Design',
    description: `Design a parking lot using object-oriented principles.`,
    examples: [
      { input: 'parkVehicle(car)', output: 'spot assigned', explanation: 'Park vehicles' }
    ],
    constraints: ['Multiple spot sizes', 'Multiple vehicle types', 'Track availability'],
    hints: [
      { order: 1, content: 'Vehicle base class (Car, Motorcycle, Bus).' },
      { order: 2, content: 'ParkingSpot with size (small, medium, large).' },
      { order: 3, content: 'ParkingLot manages levels and spots.' }
    ],
    testCases: [
      { id: '1', input: 'parkCar()', expectedOutput: 'spot assigned', isHidden: false },
      { id: '2', input: 'removeVehicle(spot)', expectedOutput: 'spot freed', isHidden: false }
    ]
  },
  {
    id: '89',
    title: 'Online Book Reader',
    slug: 'online-book-reader',
    difficulty: 'MEDIUM',
    category: 'Object-Oriented Design',
    description: `Design the data structures for an online book reader system.`,
    examples: [
      { input: 'user opens book, reads pages', output: 'display page content', explanation: 'Book reader functionality' }
    ],
    constraints: ['User management', 'Book library', 'Reading progress'],
    hints: [
      { order: 1, content: 'User, Book, Library classes.' },
      { order: 2, content: 'Display manages current book and page.' },
      { order: 3, content: 'UserManager for active user.' }
    ],
    testCases: [
      { id: '1', input: 'openBook(book)', expectedOutput: 'book opened', isHidden: false },
      { id: '2', input: 'nextPage()', expectedOutput: 'page turned', isHidden: false }
    ]
  },
  {
    id: '90',
    title: 'Hash Table',
    slug: 'hash-table-design',
    difficulty: 'MEDIUM',
    category: 'Object-Oriented Design',
    description: `Design and implement a hash table which uses chaining (linked lists) to handle collisions.`,
    examples: [
      { input: 'put("key", "value")', output: 'value stored', explanation: 'Store key-value pair' },
      { input: 'get("key")', output: '"value"', explanation: 'Retrieve value' }
    ],
    constraints: ['Handle collisions', 'Chaining with linked lists'],
    hints: [
      { order: 1, content: 'Array of linked lists.' },
      { order: 2, content: 'Hash function maps key to index.' },
      { order: 3, content: 'Handle collisions by appending to list.' }
    ],
    testCases: [
      { id: '1', input: 'put("a",1);get("a")', expectedOutput: '1', isHidden: false },
      { id: '2', input: 'put("a",1);put("a",2);get("a")', expectedOutput: '2', isHidden: false },
      { id: '3', input: 'get("missing")', expectedOutput: 'null', isHidden: true }
    ]
  },

  // ========== MORE HARD PROBLEMS (Chapter 17 continued) ==========
  {
    id: '91',
    title: 'Multi Search',
    slug: 'multi-search',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given a string b and an array of smaller strings T, design a method to search b for each small string in T.`,
    examples: [
      { input: 'b="mississippi", T=["is","ppi","hi","sis","i","ssippi"]', output: '{is:[1,4],ppi:[8],sis:[3],i:[1,4,7,10],ssippi:[5]}', explanation: 'Find all occurrences of each small string' }
    ],
    constraints: ['Multiple pattern search', 'Return all positions'],
    hints: [
      { order: 1, content: 'Build a trie from the small strings.' },
      { order: 2, content: 'Walk through b, checking trie at each position.' },
      { order: 3, content: 'Alternatively, build a suffix tree from b.' }
    ],
    testCases: [
      { id: '1', input: '"abcabc",["abc","bc"]', expectedOutput: '{abc:[0,3],bc:[1,4]}', isHidden: false },
      { id: '2', input: '"aaa",["a","aa"]', expectedOutput: '{a:[0,1,2],aa:[0,1]}', isHidden: true }
    ]
  },
  {
    id: '92',
    title: 'Smallest K',
    slug: 'smallest-k',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `Design an algorithm to find the smallest K numbers in an array.`,
    examples: [
      { input: 'arr=[1,5,2,9,3,7], k=3', output: '[1,2,3]', explanation: 'Three smallest elements' }
    ],
    constraints: ['Return k smallest elements', 'Order does not matter'],
    hints: [
      { order: 1, content: 'Sort and take first k: O(n log n).' },
      { order: 2, content: 'Max heap of size k: O(n log k).' },
      { order: 3, content: 'Selection rank algorithm: O(n) average.' }
    ],
    testCases: [
      { id: '1', input: '[1,5,2,9,3],3', expectedOutput: '[1,2,3]', isHidden: false },
      { id: '2', input: '[7,7,7,7],2', expectedOutput: '[7,7]', isHidden: false },
      { id: '3', input: '[5,4,3,2,1],5', expectedOutput: '[1,2,3,4,5]', isHidden: true }
    ]
  },
  {
    id: '93',
    title: 'Longest Without Repeat',
    slug: 'longest-without-repeat',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `Given a string, find the longest substring without repeating characters.`,
    examples: [
      { input: '"abrkaabcdefghijjxxx"', output: '10', explanation: '"bcdefghij" has length 10' },
      { input: '"abcabcbb"', output: '3', explanation: '"abc" has length 3' }
    ],
    constraints: ['No repeating characters in window', 'Return length'],
    hints: [
      { order: 1, content: 'Sliding window technique.' },
      { order: 2, content: 'Track last seen position of each character.' },
      { order: 3, content: 'Move start when duplicate found.' }
    ],
    testCases: [
      { id: '1', input: '"abcabcbb"', expectedOutput: '3', isHidden: false },
      { id: '2', input: '"bbbbb"', expectedOutput: '1', isHidden: false },
      { id: '3', input: '"pwwkew"', expectedOutput: '3', isHidden: true }
    ]
  },
  {
    id: '94',
    title: 'Word Rectangle',
    slug: 'word-rectangle',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given a list of millions of words, design an algorithm to create the largest possible rectangle of letters such that every row forms a word and every column forms a word.`,
    examples: [
      { input: '["cat","dog","rat","row","top","pot"]', output: 'Rectangle with valid words in rows and columns', explanation: 'Maximize area' }
    ],
    constraints: ['All rows are words', 'All columns are words', 'Maximize area'],
    hints: [
      { order: 1, content: 'Group words by length.' },
      { order: 2, content: 'Try all combinations of row length and column length.' },
      { order: 3, content: 'Use trie for prefix checking during construction.' }
    ],
    testCases: [
      { id: '1', input: '["the","quick","brown"]', expectedOutput: 'valid rectangle', isHidden: false },
      { id: '2', input: '["ab","ba"]', expectedOutput: '2x2 rectangle', isHidden: true }
    ]
  },
  {
    id: '95',
    title: 'Max Black Square',
    slug: 'max-black-square',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Imagine you have a square matrix, where each cell (pixel) is either black or white. Design an algorithm to find the maximum subsquare such that all four borders are filled with black pixels.`,
    examples: [
      { input: '4x4 matrix with black/white pixels', output: 'largest subsquare with black borders', explanation: 'Find max border square' }
    ],
    constraints: ['Only borders need to be black', 'Interior can be any color'],
    hints: [
      { order: 1, content: 'Precompute: for each cell, how many black pixels to the right and below.' },
      { order: 2, content: 'Check each possible square from largest to smallest.' },
      { order: 3, content: 'For each top-left, verify all four sides.' }
    ],
    testCases: [
      { id: '1', input: '[[1,0],[0,1]]', expectedOutput: '1', isHidden: false },
      { id: '2', input: '[[1,1,1],[1,0,1],[1,1,1]]', expectedOutput: '3', isHidden: true }
    ]
  },
  {
    id: '96',
    title: 'Word Distance',
    slug: 'word-distance',
    difficulty: 'MEDIUM',
    category: 'Hard Problems',
    description: `You have a large text file containing words. Given any two words, find the shortest distance (in terms of number of words) between them in the file. If the operation will be repeated many times for the same file (but different pairs), can you optimize?`,
    examples: [
      { input: 'file=["the","quick","brown","fox","quick"], w1="quick", w2="fox"', output: '1', explanation: 'quick and fox are adjacent' }
    ],
    constraints: ['Distance in number of words', 'Optimize for repeated queries'],
    hints: [
      { order: 1, content: 'Single query: scan and track positions.' },
      { order: 2, content: 'Multiple queries: preprocess into word -> positions map.' },
      { order: 3, content: 'Use two-pointer technique on sorted position lists.' }
    ],
    testCases: [
      { id: '1', input: '["a","b","c","b","a"],"a","b"', expectedOutput: '1', isHidden: false },
      { id: '2', input: '["a","c","c","c","b"],"a","b"', expectedOutput: '4', isHidden: true }
    ]
  },
  {
    id: '97',
    title: 'BiNode',
    slug: 'binode',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Consider a simple data structure called BiNode, which has pointers to two other nodes. The data structure BiNode could be used to represent both a binary tree (where node1 is the left node and node2 is the right) or a doubly linked list (where node1 is the previous node and node2 is the next). Implement a method to convert a binary search tree into a doubly linked list.`,
    examples: [
      { input: 'BST with nodes 1,2,3,4,5', output: 'Doubly linked list: 1<->2<->3<->4<->5', explanation: 'In-order to linked list' }
    ],
    constraints: ['In-place conversion', 'In-order traversal order'],
    hints: [
      { order: 1, content: 'Think about in-order traversal.' },
      { order: 2, content: 'Track previous node during traversal.' },
      { order: 3, content: 'Connect previous.node2 to current, current.node1 to previous.' }
    ],
    testCases: [
      { id: '1', input: 'BST[2,1,3]', expectedOutput: '1<->2<->3', isHidden: false },
      { id: '2', input: 'BST[4,2,5,1,3]', expectedOutput: '1<->2<->3<->4<->5', isHidden: true }
    ]
  },
  {
    id: '98',
    title: 'Re-Space',
    slug: 're-space',
    difficulty: 'HARD',
    category: 'Hard Problems',
    description: `Given a dictionary (list of words) and a string with all spaces removed, find the optimal way to add spaces to minimize the number of unrecognized characters.`,
    examples: [
      { input: 'dict=["looked","just","like","her","brother"], str="jesslookedjustliketimherbrother"', output: '"jess looked just like tim her brother"', explanation: 'Minimize unrecognized: jess and tim' }
    ],
    constraints: ['Minimize unrecognized characters', 'Words from dictionary'],
    hints: [
      { order: 1, content: 'Dynamic programming approach.' },
      { order: 2, content: 'dp[i] = min unrecognized chars for first i chars.' },
      { order: 3, content: 'For each position, try all dictionary words that end there.' }
    ],
    testCases: [
      { id: '1', input: '["i","like","cat"],"ilikecats"', expectedOutput: '1 unrecognized', isHidden: false },
      { id: '2', input: '["a","b","ab"],"aab"', expectedOutput: '0 unrecognized', isHidden: true }
    ]
  },

  // ========== SYSTEM DESIGN & SCALABILITY (Chapter 9) ==========
  {
    id: '99',
    title: 'Stock Data',
    slug: 'stock-data',
    difficulty: 'MEDIUM',
    category: 'System Design',
    description: `Imagine you are building some sort of service that will be called by up to 1,000 client applications to get simple end-of-day stock price information. You may assume that you already have the data, and you can store it in any format you wish. How would you design the client-facing service that provides the information to client applications?`,
    examples: [
      { input: 'getStockPrice("GOOG", date)', output: 'stock price data', explanation: 'API design for stock data' }
    ],
    constraints: ['Up to 1000 clients', 'End-of-day data', 'Consider caching'],
    hints: [
      { order: 1, content: 'Consider REST vs file-based approach.' },
      { order: 2, content: 'Caching is important for repeated queries.' },
      { order: 3, content: 'Think about data format: JSON, XML, CSV.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'API design', isHidden: false }
    ]
  },
  {
    id: '100',
    title: 'Social Network',
    slug: 'social-network',
    difficulty: 'HARD',
    category: 'System Design',
    description: `How would you design the data structures for a very large social network like Facebook or LinkedIn? Describe how you would design an algorithm to show the shortest path between two people.`,
    examples: [
      { input: 'findPath(personA, personB)', output: 'shortest connection path', explanation: 'Six degrees of separation' }
    ],
    constraints: ['Billions of users', 'Distributed system', 'BFS for shortest path'],
    hints: [
      { order: 1, content: 'Can\'t store all users on one machine.' },
      { order: 2, content: 'Bidirectional BFS is more efficient.' },
      { order: 3, content: 'Consider geographic distribution of data.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'System architecture', isHidden: false }
    ]
  },
  {
    id: '101',
    title: 'Web Crawler',
    slug: 'web-crawler',
    difficulty: 'HARD',
    category: 'System Design',
    description: `If you were designing a web crawler, how would you avoid getting into infinite loops?`,
    examples: [
      { input: 'crawl(seedUrl)', output: 'crawled pages without infinite loops', explanation: 'Avoid revisiting pages' }
    ],
    constraints: ['Detect duplicate URLs', 'Handle redirects', 'Manage URL canonicalization'],
    hints: [
      { order: 1, content: 'Use a hash set to track visited URLs.' },
      { order: 2, content: 'Canonicalize URLs to handle variations.' },
      { order: 3, content: 'Consider URL hash with bloom filter for scale.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'Crawler design', isHidden: false }
    ]
  },
  {
    id: '102',
    title: 'Duplicate URLs',
    slug: 'duplicate-urls',
    difficulty: 'HARD',
    category: 'System Design',
    description: `You have 10 billion URLs. How do you detect the duplicate documents? In this case, assume "duplicate" means that the URLs are identical.`,
    examples: [
      { input: '10 billion URLs', output: 'set of unique URLs', explanation: 'Deduplicate at scale' }
    ],
    constraints: ['10 billion URLs', 'Limited memory', 'Distributed processing'],
    hints: [
      { order: 1, content: '10B URLs * 100 chars = 1TB - won\'t fit in memory.' },
      { order: 2, content: 'Split into chunks by hash of URL.' },
      { order: 3, content: 'Process each chunk separately on different machines.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'Deduplication strategy', isHidden: false }
    ]
  },
  {
    id: '103',
    title: 'Cache',
    slug: 'cache-design',
    difficulty: 'MEDIUM',
    category: 'System Design',
    description: `Imagine a web server for a simplified search engine. The system has 100 machines to respond to search queries, which may then call out to another cluster of machines to get the result. The machine receiving the request is random. How would you design a caching mechanism for recent queries?`,
    examples: [
      { input: 'search(query)', output: 'cached or computed result', explanation: 'Distributed caching' }
    ],
    constraints: ['100 machines', 'Random request distribution', 'Cache recent queries'],
    hints: [
      { order: 1, content: 'Option 1: Each machine has its own cache.' },
      { order: 2, content: 'Option 2: Distributed cache (hash query to machine).' },
      { order: 3, content: 'Consider cache invalidation strategy.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'Caching strategy', isHidden: false }
    ]
  },
  {
    id: '104',
    title: 'Sales Rank',
    slug: 'sales-rank',
    difficulty: 'MEDIUM',
    category: 'System Design',
    description: `A large eCommerce company wishes to list the best-selling products, overall and by category. For example, one product might be the #1056th best-selling product overall but the #13th best-selling product under "Sports Equipment" and the #24th best-selling product under "Safety". Describe how you would design this system.`,
    examples: [
      { input: 'getRank(productId, category)', output: 'sales rank', explanation: 'Product ranking system' }
    ],
    constraints: ['Multiple categories per product', 'Real-time updates', 'High read volume'],
    hints: [
      { order: 1, content: 'Don\'t need perfect accuracy - periodic updates OK.' },
      { order: 2, content: 'Sort products within each category periodically.' },
      { order: 3, content: 'Consider using a write-behind cache.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'Ranking system design', isHidden: false }
    ]
  },
  {
    id: '105',
    title: 'Personal Finance Manager',
    slug: 'personal-finance-manager',
    difficulty: 'MEDIUM',
    category: 'System Design',
    description: `Explain how you would design a personal financial manager like Mint.com. This system would connect to your bank accounts, analyze spending habits, and make recommendations.`,
    examples: [
      { input: 'sync bank accounts, categorize transactions', output: 'spending analysis and recommendations', explanation: 'Financial aggregation' }
    ],
    constraints: ['Bank API integration', 'Transaction categorization', 'Data security'],
    hints: [
      { order: 1, content: 'Consider how to securely store credentials.' },
      { order: 2, content: 'ML for transaction categorization.' },
      { order: 3, content: 'Real-time vs batch processing.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'System architecture', isHidden: false }
    ]
  },
  {
    id: '106',
    title: 'Pastebin',
    slug: 'pastebin',
    difficulty: 'MEDIUM',
    category: 'System Design',
    description: `Design a system like Pastebin, where a user can enter a piece of text and get a randomly generated URL to access it.`,
    examples: [
      { input: 'createPaste(text)', output: 'unique URL', explanation: 'Text sharing service' }
    ],
    constraints: ['URL shortening', 'Expiration', 'High availability'],
    hints: [
      { order: 1, content: 'Generate unique short IDs (base62 encoding).' },
      { order: 2, content: 'Store text in database with TTL for expiration.' },
      { order: 3, content: 'Consider read-heavy workload optimization.' }
    ],
    testCases: [
      { id: '1', input: 'Design discussion', expectedOutput: 'Pastebin architecture', isHidden: false }
    ]
  },

  // ========== MORE MATH & LOGIC PUZZLES (Chapter 6) ==========
  {
    id: '107',
    title: 'The Heavy Pill',
    slug: 'heavy-pill',
    difficulty: 'MEDIUM',
    category: 'Math and Logic',
    description: `You have 20 bottles of pills. 19 bottles have 1.0 gram pills, but one has pills of weight 1.1 grams. Given a scale that provides an exact measurement, how would you find the heavy bottle? You can only use the scale once.`,
    examples: [
      { input: '20 bottles, one with heavy pills', output: 'identify heavy bottle with one weighing', explanation: 'Clever weighing strategy' }
    ],
    constraints: ['Only one use of scale', 'Scale gives exact weight'],
    hints: [
      { order: 1, content: 'Take different number of pills from each bottle.' },
      { order: 2, content: 'Take 1 from bottle 1, 2 from bottle 2, etc.' },
      { order: 3, content: 'Expected weight vs actual weight reveals bottle.' }
    ],
    testCases: [
      { id: '1', input: 'Bottle 5 is heavy', expectedOutput: 'Weight differs by 0.5g', isHidden: false }
    ]
  },
  {
    id: '108',
    title: 'Basketball',
    slug: 'basketball',
    difficulty: 'MEDIUM',
    category: 'Math and Logic',
    description: `You have a basketball hoop and can play one of two games. Game 1: You get one shot. Game 2: You get three shots and must make 2 of 3. p is the probability of making a shot. For which values of p should you pick Game 1 vs Game 2?`,
    examples: [
      { input: 'p = 0.5', output: 'Game 2 (0.5 vs 0.5)', explanation: 'Equal for p=0.5' },
      { input: 'p = 0.3', output: 'Game 1 better', explanation: 'Low p favors Game 1' }
    ],
    constraints: ['Calculate probabilities', 'Compare expected outcomes'],
    hints: [
      { order: 1, content: 'Game 1 probability: p' },
      { order: 2, content: 'Game 2: P(make 2 or 3) = 3p²(1-p) + p³' },
      { order: 3, content: 'Solve p > 3p² - 2p³' }
    ],
    testCases: [
      { id: '1', input: 'p=0.5', expectedOutput: 'Equal', isHidden: false },
      { id: '2', input: 'p=0.2', expectedOutput: 'Game 1', isHidden: false }
    ]
  },
  {
    id: '109',
    title: 'Dominos',
    slug: 'dominos',
    difficulty: 'EASY',
    category: 'Math and Logic',
    description: `There is an 8x8 chess board with two diagonally opposite corners cut off. You are given 31 dominos, and a single domino can cover exactly two squares. Can you cover the entire board with dominos?`,
    examples: [
      { input: '8x8 board, 2 corners removed, 31 dominos', output: 'impossible', explanation: 'Color-based proof' }
    ],
    constraints: ['62 squares remaining', '31 dominos cover 62 squares'],
    hints: [
      { order: 1, content: 'Think about the colors of the squares.' },
      { order: 2, content: 'Each domino covers one black and one white.' },
      { order: 3, content: 'Opposite corners are the same color.' }
    ],
    testCases: [
      { id: '1', input: '8x8 board, 2 opposite corners removed', expectedOutput: 'impossible', isHidden: false }
    ]
  },
  {
    id: '110',
    title: 'Ants on Triangle',
    slug: 'ants-on-triangle',
    difficulty: 'MEDIUM',
    category: 'Math and Logic',
    description: `There are three ants on different vertices of a triangle. What is the probability of collision if they start walking on the sides of the triangle? Assume each ant randomly picks a direction.`,
    examples: [
      { input: '3 ants on triangle vertices', output: '0.75', explanation: 'Probability of collision' }
    ],
    constraints: ['Each ant picks direction randomly', 'Collision if any two meet'],
    hints: [
      { order: 1, content: 'No collision only if all go same direction.' },
      { order: 2, content: 'P(all clockwise) = (1/2)³ = 1/8' },
      { order: 3, content: 'P(all counter-clockwise) = 1/8' }
    ],
    testCases: [
      { id: '1', input: 'Triangle, 3 ants', expectedOutput: '0.75', isHidden: false },
      { id: '2', input: 'n-gon, n ants', expectedOutput: '1 - 2*(1/2)^n', isHidden: false }
    ]
  },
  {
    id: '111',
    title: 'Jugs of Water',
    slug: 'jugs-of-water',
    difficulty: 'MEDIUM',
    category: 'Math and Logic',
    description: `You have a five-quart jug, a three-quart jug, and an unlimited supply of water. How would you come up with exactly four quarts of water?`,
    examples: [
      { input: '5-quart jug, 3-quart jug', output: 'sequence of fills/pours', explanation: 'Get exactly 4 quarts' }
    ],
    constraints: ['No measuring marks on jugs', 'Can fill, empty, or pour'],
    hints: [
      { order: 1, content: 'Fill 5-quart, pour into 3-quart.' },
      { order: 2, content: 'Empty 3-quart, pour remaining 2 into it.' },
      { order: 3, content: 'Fill 5-quart again, pour into 3-quart until full.' }
    ],
    testCases: [
      { id: '1', input: '5-quart, 3-quart jugs', expectedOutput: '4 quarts in 5-quart jug', isHidden: false }
    ]
  },
  {
    id: '112',
    title: 'Blue-Eyed Island',
    slug: 'blue-eyed-island',
    difficulty: 'HARD',
    category: 'Math and Logic',
    description: `A bunch of people are living on an island, when a visitor comes with a strange order: all blue-eyed people must leave the island as soon as possible. There will be a flight out at 8:00pm every evening. Everyone can see everyone else's eye color, but no one knows their own. They cannot communicate eye color. If anyone deduces their own eye color, they must leave that evening. All villagers are logical. Given that there are n blue-eyed people, how many days will it take before they all leave?`,
    examples: [
      { input: 'n=1 blue-eyed person', output: '1 day', explanation: 'Sees no blue, knows they are blue' },
      { input: 'n=2 blue-eyed people', output: '2 days', explanation: 'Induction on day 2' }
    ],
    constraints: ['All perfectly logical', 'No communication', 'Common knowledge'],
    hints: [
      { order: 1, content: 'Base case: n=1 leaves day 1.' },
      { order: 2, content: 'n=2: each waits for other, both leave day 2.' },
      { order: 3, content: 'By induction, n people leave on day n.' }
    ],
    testCases: [
      { id: '1', input: 'n=1', expectedOutput: '1 day', isHidden: false },
      { id: '2', input: 'n=100', expectedOutput: '100 days', isHidden: false }
    ]
  },
  {
    id: '113',
    title: 'The Apocalypse',
    slug: 'the-apocalypse',
    difficulty: 'MEDIUM',
    category: 'Math and Logic',
    description: `In the new post-apocalyptic world, the queen desperately wants a girl. She decrees that all families should ensure they have a girl or face punishment. If all families abide by this policy—having children until they have a girl and then stopping—what will be the gender ratio?`,
    examples: [
      { input: 'Families stop after first girl', output: '50/50 ratio', explanation: 'Each birth is independent' }
    ],
    constraints: ['50% boy/girl probability per birth', 'Stop after first girl'],
    hints: [
      { order: 1, content: 'Each family has exactly 1 girl.' },
      { order: 2, content: 'Expected boys per family: 0*0.5 + 1*0.25 + 2*0.125 + ... = 1' },
      { order: 3, content: 'Population ratio remains 50/50.' }
    ],
    testCases: [
      { id: '1', input: 'Large population', expectedOutput: '50% girls, 50% boys', isHidden: false }
    ]
  },
  {
    id: '114',
    title: 'Egg Drop',
    slug: 'egg-drop',
    difficulty: 'HARD',
    category: 'Math and Logic',
    description: `There is a building of 100 floors. If an egg drops from the Nth floor or above, it will break. If it's dropped from below floor N, it won't break. You're given two eggs. Find N with the minimum number of drops in the worst case.`,
    examples: [
      { input: '100 floors, 2 eggs', output: '14 drops', explanation: 'Optimal strategy' }
    ],
    constraints: ['Minimize worst-case drops', 'Only 2 eggs'],
    hints: [
      { order: 1, content: 'Load balancing: if egg breaks, search linearly below.' },
      { order: 2, content: 'First drop at floor X, then X-1 floors to search.' },
      { order: 3, content: 'X + (X-1) + (X-2) + ... + 1 >= 100, so X = 14.' }
    ],
    testCases: [
      { id: '1', input: '100 floors, 2 eggs', expectedOutput: '14', isHidden: false },
      { id: '2', input: '10 floors, 2 eggs', expectedOutput: '4', isHidden: true }
    ]
  },

  // ========== MORE RECURSION (Chapter 8 continued) ==========
  {
    id: '115',
    title: 'Robot in a Grid',
    slug: 'robot-in-grid',
    difficulty: 'MEDIUM',
    category: 'Recursion and Dynamic Programming',
    description: `Imagine a robot sitting on the upper left corner of grid with r rows and c columns. The robot can only move in two directions, right and down, but certain cells are "off limits" such that the robot cannot step on them. Design an algorithm to find a path for the robot from the top left to the bottom right.`,
    examples: [
      { input: 'grid = [[0,0,0],[0,1,0],[0,0,0]]', output: '[(0,0),(0,1),(0,2),(1,2),(2,2)]', explanation: 'Path avoiding obstacle at (1,1)' }
    ],
    constraints: ['Can only move right or down', 'Some cells blocked', 'Find any valid path'],
    hints: [
      { order: 1, content: 'Start from the end and work backwards.' },
      { order: 2, content: 'Use memoization to cache failed cells.' },
      { order: 3, content: 'If a cell leads to no path, don\'t revisit it.' }
    ],
    testCases: [
      { id: '1', input: '[[0,0],[0,0]]', expectedOutput: 'path exists', isHidden: false },
      { id: '2', input: '[[0,1],[1,0]]', expectedOutput: 'no path', isHidden: false },
      { id: '3', input: '[[0,0,0],[1,1,0],[0,0,0]]', expectedOutput: 'path via right edge', isHidden: true }
    ]
  },
  {
    id: '116',
    title: 'Stack of Boxes',
    slug: 'stack-of-boxes',
    difficulty: 'HARD',
    category: 'Recursion and Dynamic Programming',
    description: `You have a stack of n boxes, with widths w, heights h, and depths d. The boxes can only be stacked on top of one another if each box is strictly larger in all dimensions. Implement a method to compute the height of the tallest possible stack.`,
    examples: [
      { input: 'boxes = [(1,1,1), (2,2,2), (3,3,3)]', output: '6', explanation: 'Stack all three: 1+2+3=6' }
    ],
    constraints: ['Strictly larger in ALL dimensions', 'Maximize total height'],
    hints: [
      { order: 1, content: 'Sort boxes by one dimension.' },
      { order: 2, content: 'For each box, find best stack with it at bottom.' },
      { order: 3, content: 'Use memoization to avoid recomputation.' }
    ],
    testCases: [
      { id: '1', input: '[(1,1,1),(2,2,2)]', expectedOutput: '3', isHidden: false },
      { id: '2', input: '[(1,1,1),(2,3,4),(2,6,7),(3,4,5)]', expectedOutput: '10', isHidden: true }
    ]
  },

  // ========== MORE TREES AND GRAPHS (Chapter 4 continued) ==========
  {
    id: '117',
    title: 'BST Sequences',
    slug: 'bst-sequences',
    difficulty: 'HARD',
    category: 'Trees and Graphs',
    description: `A binary search tree was created by traversing through an array from left to right and inserting each element. Given a BST with distinct elements, print all possible arrays that could have led to this tree.`,
    examples: [
      { input: 'BST with root 2, left 1, right 3', output: '[[2,1,3],[2,3,1]]', explanation: 'Root must come first, then either subtree' }
    ],
    constraints: ['Distinct elements', 'All valid insertion orders'],
    hints: [
      { order: 1, content: 'Root must be first.' },
      { order: 2, content: 'Left and right subtrees can be interleaved.' },
      { order: 3, content: 'Recursively weave left and right sequences.' }
    ],
    testCases: [
      { id: '1', input: 'BST[2,1,3]', expectedOutput: '[[2,1,3],[2,3,1]]', isHidden: false },
      { id: '2', input: 'BST[1]', expectedOutput: '[[1]]', isHidden: false }
    ]
  },
  {
    id: '118',
    title: 'Random Node',
    slug: 'random-node',
    difficulty: 'MEDIUM',
    category: 'Trees and Graphs',
    description: `You are implementing a binary search tree class from scratch which, in addition to insert, find, and delete, has a method getRandomNode() which returns a random node from the tree. All nodes should be equally likely to be chosen. Design and implement an algorithm for getRandomNode.`,
    examples: [
      { input: 'tree.getRandomNode()', output: 'random node with equal probability', explanation: 'Each node equally likely' }
    ],
    constraints: ['Equal probability for all nodes', 'Efficient implementation'],
    hints: [
      { order: 1, content: 'Store size at each node.' },
      { order: 2, content: 'Random number determines left, right, or current.' },
      { order: 3, content: 'P(current) = 1/size, P(left) = leftSize/size, etc.' }
    ],
    testCases: [
      { id: '1', input: 'BST with 3 nodes', expectedOutput: 'each node 1/3 probability', isHidden: false }
    ]
  },

  // ========== MORE SORTING AND SEARCHING (Chapter 10 continued) ==========
  {
    id: '119',
    title: 'Find Duplicates',
    slug: 'find-duplicates',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `You have an array with all the numbers from 1 to N, where N is at most 32,000. The array may have duplicate entries and you do not know what N is. With only 4 kilobytes of memory available, how would you print all duplicate elements in the array?`,
    examples: [
      { input: '[1, 5, 1, 10, 12, 10]', output: '[1, 10]', explanation: 'Duplicates found' }
    ],
    constraints: ['4KB memory only', 'N up to 32000', 'Find all duplicates'],
    hints: [
      { order: 1, content: '4KB = 32000 bits, enough for a bit vector.' },
      { order: 2, content: 'Use bit vector where bit[i] indicates if i is seen.' },
      { order: 3, content: 'If bit already set, it\'s a duplicate.' }
    ],
    testCases: [
      { id: '1', input: '[1,2,3,1,2]', expectedOutput: '[1,2]', isHidden: false },
      { id: '2', input: '[5,5,5]', expectedOutput: '[5]', isHidden: false },
      { id: '3', input: '[1,2,3,4,5]', expectedOutput: '[]', isHidden: true }
    ]
  },
  {
    id: '120',
    title: 'Search in Rotated Array',
    slug: 'search-rotated-array',
    difficulty: 'MEDIUM',
    category: 'Sorting and Searching',
    description: `Given a sorted array of n integers that has been rotated an unknown number of times, write code to find an element in the array. You may assume that the array was originally sorted in increasing order.`,
    examples: [
      { input: 'arr=[15,16,19,20,25,1,3,4,5,7,10,14], target=5', output: '8', explanation: 'Element 5 is at index 8' }
    ],
    constraints: ['Rotated sorted array', 'Find element index', 'O(log n) expected'],
    hints: [
      { order: 1, content: 'Modified binary search.' },
      { order: 2, content: 'One half is always sorted.' },
      { order: 3, content: 'Check which half target could be in.' }
    ],
    testCases: [
      { id: '1', input: '[4,5,6,7,0,1,2],0', expectedOutput: '4', isHidden: false },
      { id: '2', input: '[4,5,6,7,0,1,2],3', expectedOutput: '-1', isHidden: false },
      { id: '3', input: '[1],1', expectedOutput: '0', isHidden: true }
    ]
  }
];

// Get problem by slug
export function getProblemBySlug(slug: string): Problem | undefined {
  return INITIAL_PROBLEMS.find(p => p.slug === slug);
}

// Get problem by ID
export function getProblemById(id: string): Problem | undefined {
  return INITIAL_PROBLEMS.find(p => p.id === id);
}

// Get all problems
export function getAllProblems(): Problem[] {
  return INITIAL_PROBLEMS;
}

// Get problems by difficulty
export function getProblemsByDifficulty(difficulty: 'EASY' | 'MEDIUM' | 'HARD'): Problem[] {
  return INITIAL_PROBLEMS.filter(p => p.difficulty === difficulty);
}

// Get problems by category
export function getProblemsByCategory(category: string): Problem[] {
  return INITIAL_PROBLEMS.filter(p => p.category === category);
}
