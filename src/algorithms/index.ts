import { AlgorithmType, Step, AlgorithmData } from '../types';

export const ALGORITHM_INFO: Record<AlgorithmType, AlgorithmData> = {
  [AlgorithmType.MERGE_SORT]: {
    id: AlgorithmType.MERGE_SORT,
    name: 'MERGE SORT',
    number: '01',
    complexity: {
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
    },
    explanation: `
### Divide
Split the array into two halves recursively until each subarray contains only one element.

### Conquer
Sort the subarrays. Since a single element is already sorted, we move to the combine step.

### Combine
Merge the sorted subarrays back together into a single sorted array.
    `,
  },
  [AlgorithmType.QUICK_SORT]: {
    id: AlgorithmType.QUICK_SORT,
    name: 'QUICK SORT',
    number: '02',
    complexity: {
      recurrence: 'T(n) = T(k) + T(n-k-1) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n^2)',
      space: 'O(log n)',
    },
    explanation: `
### Divide
Pick an element as a pivot and partition the array around it such that elements smaller than pivot are on the left and larger on the right.

### Conquer
Recursively sort the left and right partitions.

### Combine
The array is sorted in-place, so no explicit combine step is needed.
    `,
  },
  [AlgorithmType.MATRIX_MULTIPLICATION]: {
    id: AlgorithmType.MATRIX_MULTIPLICATION,
    name: 'MATRIX MULTIPLICATION',
    number: '03',
    complexity: {
      recurrence: 'T(n) = 8T(n/2) + O(n^2)',
      best: 'O(n^3)',
      average: 'O(n^3)',
      worst: 'O(n^3)',
      space: 'O(n^2)',
    },
    explanation: `
### Divide
Divide the n x n matrices into four n/2 x n/2 submatrices.

### Conquer
Recursively compute 8 matrix multiplications of the submatrices.

### Combine
Add the resulting submatrices to form the final product matrix.
    `,
  },
  [AlgorithmType.STRASSENS_MULTIPLICATION]: {
    id: AlgorithmType.STRASSENS_MULTIPLICATION,
    name: 'STRASSENS MULTIPLICATION',
    number: '04',
    complexity: {
      recurrence: 'T(n) = 7T(n/2) + O(n^2)',
      best: 'O(n^2.81)',
      average: 'O(n^2.81)',
      worst: 'O(n^2.81)',
      space: 'O(n^2)',
    },
    explanation: `
### Divide
Divide the matrices into submatrices.

### Conquer
Compute 7 matrix multiplications instead of 8 using Strassen's formulas.

### Combine
Combine the 7 products to form the final matrix.
    `,
  },
  [AlgorithmType.MIN_MAX_FINDING]: {
    id: AlgorithmType.MIN_MAX_FINDING,
    name: 'MIN MAX FINDING',
    number: '05',
    complexity: {
      recurrence: 'T(n) = 2T(n/2) + 2',
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)',
      space: 'O(log n)',
    },
    explanation: `
### Divide
Split the array into two halves.

### Conquer
Recursively find the min and max of each half.

### Combine
Compare the min/max of the two halves to find the global min and max.
    `,
  },
  [AlgorithmType.LARGEST_SUBARRAY_SUM]: {
    id: AlgorithmType.LARGEST_SUBARRAY_SUM,
    name: 'LARGEST SUBARRAY SUM',
    number: '06',
    complexity: {
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(log n)',
    },
    explanation: `
### Divide
Split the array into two halves.

### Conquer
Recursively find the max subarray sum in the left half and right half.

### Combine
Find the max subarray sum that crosses the midpoint and take the maximum of all three.
    `,
  },
  [AlgorithmType.CLOSEST_PAIR_OF_POINTS]: {
    id: AlgorithmType.CLOSEST_PAIR_OF_POINTS,
    name: 'CLOSEST PAIR',
    number: '07',
    complexity: {
      recurrence: 'T(n) = 2T(n/2) + O(n log n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
    },
    explanation: `
### Divide
Sort points by x-coordinate and split into two halves by a vertical line.

### Conquer
Recursively find the closest pair in each half.

### Combine
Check if there's a closer pair that crosses the dividing line within a strip of width 2d.
    `,
  },
  [AlgorithmType.CONVEX_HULL]: {
    id: AlgorithmType.CONVEX_HULL,
    name: 'CONVEX HULL',
    number: '08',
    complexity: {
      recurrence: 'T(n) = 2T(n/2) + O(n)',
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
      space: 'O(n)',
    },
    explanation: `
### Divide
Sort points by x-coordinate and split into two halves.

### Conquer
Recursively find the convex hull of each half.

### Combine
Find the upper and lower common tangents to merge the two hulls.
    `,
  },
};

// Helper to generate Merge Sort steps
export const generateMergeSortSteps = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const array = [...arr];

  const mergeSort = (l: number, r: number) => {
    if (l >= r) return;

    const mid = Math.floor((l + r) / 2);
    
    steps.push({
      description: `Dividing array at index ${mid}`,
      phase: 'DIVIDE',
      state: [...array],
      activeRange: [l, r],
      highlightIndices: [mid],
    });

    mergeSort(l, mid);
    mergeSort(mid + 1, r);

    // Merge
    const left = array.slice(l, mid + 1);
    const right = array.slice(mid + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        array[k] = left[i];
        i++;
      } else {
        array[k] = right[j];
        j++;
      }
      k++;
      steps.push({
        description: `Merging elements: comparing ${left[i-1] || left[i]} and ${right[j-1] || right[j]}`,
        phase: 'COMBINE',
        state: [...array],
        activeRange: [l, r],
        highlightIndices: [k - 1],
      });
    }

    while (i < left.length) {
      array[k] = left[i];
      i++;
      k++;
      steps.push({
        description: `Adding remaining elements from left subarray`,
        phase: 'COMBINE',
        state: [...array],
        activeRange: [l, r],
        highlightIndices: [k - 1],
      });
    }

    while (j < right.length) {
      array[k] = right[j];
      j++;
      k++;
      steps.push({
        description: `Adding remaining elements from right subarray`,
        phase: 'COMBINE',
        state: [...array],
        activeRange: [l, r],
        highlightIndices: [k - 1],
      });
    }
  };

  steps.push({
    description: 'Starting Merge Sort',
    phase: 'DIVIDE',
    state: [...array],
  });

  mergeSort(0, array.length - 1);

  steps.push({
    description: 'Merge Sort complete',
    phase: 'COMBINE',
    state: [...array],
  });

  return steps;
};

// Helper to generate Quick Sort steps
export const generateQuickSortSteps = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const array = [...arr];

  const partition = (low: number, high: number) => {
    const pivot = array[high];
    steps.push({
      description: `Choosing pivot: ${pivot} at index ${high}`,
      phase: 'DIVIDE',
      state: [...array],
      activeRange: [low, high],
      highlightIndices: [high],
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({
        description: `Comparing ${array[j]} with pivot ${pivot}`,
        phase: 'CONQUER',
        state: [...array],
        activeRange: [low, high],
        highlightIndices: [j, high],
      });

      if (array[j] < pivot) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];
        steps.push({
          description: `Swapping ${array[i]} and ${array[j]}`,
          phase: 'CONQUER',
          state: [...array],
          activeRange: [low, high],
          highlightIndices: [i, j],
        });
      }
    }
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    steps.push({
      description: `Placing pivot at its correct position`,
      phase: 'CONQUER',
      state: [...array],
      activeRange: [low, high],
      highlightIndices: [i + 1, high],
    });
    return i + 1;
  };

  const quickSort = (low: number, high: number) => {
    if (low < high) {
      const pi = partition(low, high);
      quickSort(low, pi - 1);
      quickSort(pi + 1, high);
    }
  };

  steps.push({
    description: 'Starting Quick Sort',
    phase: 'DIVIDE',
    state: [...array],
  });

  quickSort(0, array.length - 1);

  steps.push({
    description: 'Quick Sort complete',
    phase: 'CONQUER',
    state: [...array],
  });

  return steps;
};

// Helper to generate Min-Max steps
export const generateMinMaxSteps = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const array = [...arr];

  const findMinMax = (l: number, r: number): { min: number, max: number } => {
    steps.push({
      description: `Exploring range [${l}, ${r}]`,
      phase: 'DIVIDE',
      state: { array, l, r },
      activeRange: [l, r],
    });

    if (l === r) {
      return { min: array[l], max: array[l] };
    }

    if (r === l + 1) {
      const min = Math.min(array[l], array[r]);
      const max = Math.max(array[l], array[r]);
      steps.push({
        description: `Base case: min=${min}, max=${max}`,
        phase: 'CONQUER',
        state: { array, l, r, min, max },
        activeRange: [l, r],
      });
      return { min, max };
    }

    const mid = Math.floor((l + r) / 2);
    const left = findMinMax(l, mid);
    const right = findMinMax(mid + 1, r);

    const min = Math.min(left.min, right.min);
    const max = Math.max(left.max, right.max);

    steps.push({
      description: `Combining results: global min=${min}, max=${max}`,
      phase: 'COMBINE',
      state: { array, l, r, min, max },
      activeRange: [l, r],
    });

    return { min, max };
  };

  findMinMax(0, array.length - 1);
  return steps;
};

// Helper to generate Largest Subarray Sum steps
export const generateLargestSubarraySumSteps = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const array = [...arr];

  const maxCrossingSum = (l: number, mid: number, r: number) => {
    let sum = 0;
    let leftSum = -Infinity;
    let maxLeft = mid;
    for (let i = mid; i >= l; i--) {
      sum += array[i];
      if (sum > leftSum) {
        leftSum = sum;
        maxLeft = i;
      }
    }

    sum = 0;
    let rightSum = -Infinity;
    let maxRight = mid + 1;
    for (let i = mid + 1; i <= r; i++) {
      sum += array[i];
      if (sum > rightSum) {
        rightSum = sum;
        maxRight = i;
      }
    }

    steps.push({
      description: `Calculating crossing sum: ${leftSum + rightSum}`,
      phase: 'COMBINE',
      state: array,
      activeRange: [maxLeft, maxRight],
    });

    return leftSum + rightSum;
  };

  const maxSubArraySum = (l: number, r: number): number => {
    steps.push({
      description: `Exploring range [${l}, ${r}]`,
      phase: 'DIVIDE',
      state: array,
      activeRange: [l, r],
    });

    if (l === r) return array[l];

    const mid = Math.floor((l + r) / 2);

    const leftSum = maxSubArraySum(l, mid);
    const rightSum = maxSubArraySum(mid + 1, r);
    const crossSum = maxCrossingSum(l, mid, r);

    const res = Math.max(leftSum, rightSum, crossSum);
    steps.push({
      description: `Max of Left(${leftSum}), Right(${rightSum}), and Cross(${crossSum}) is ${res}`,
      phase: 'COMBINE',
      state: array,
      activeRange: [l, r],
    });
    return res;
  };

  maxSubArraySum(0, array.length - 1);
  return steps;
};

// Helper for Matrix Multiplication
export const generateMatrixSteps = (size: number): Step[] => {
  const steps: Step[] = [];
  // Simplified visualization for matrix: just show the divide steps
  const divide = (s: number, row: number, col: number) => {
    steps.push({
      description: `Dividing ${s}x${s} matrix at (${row}, ${col})`,
      phase: 'DIVIDE',
      state: { size: s, row, col },
    });
    if (s <= 2) return;
    const nextS = s / 2;
    divide(nextS, row, col);
    divide(nextS, row, col + nextS);
    divide(nextS, row + nextS, col);
    divide(nextS, row + nextS, col + nextS);
  };
  divide(size, 0, 0);
  return steps;
};

// Helper for Closest Pair
export const generateClosestPairSteps = (points: {x: number, y: number}[]): Step[] => {
  const steps: Step[] = [];
  const sorted = [...points].sort((a, b) => a.x - b.x);

  const solve = (l: number, r: number) => {
    steps.push({
      description: `Checking points from index ${l} to ${r}`,
      phase: 'DIVIDE',
      state: sorted,
      activeRange: [l, r],
    });

    if (r - l <= 3) {
      steps.push({
        description: `Base case: brute force small set`,
        phase: 'CONQUER',
        state: sorted,
        activeRange: [l, r],
      });
      return;
    }

    const mid = Math.floor((l + r) / 2);
    solve(l, mid);
    solve(mid + 1, r);

    steps.push({
      description: `Combining results across vertical line at x=${sorted[mid].x}`,
      phase: 'COMBINE',
      state: sorted,
      activeRange: [l, r],
      highlightIndices: [mid],
    });
  };

  solve(0, sorted.length - 1);
  return steps;
};

// Helper for Convex Hull
export const generateConvexHullSteps = (points: {x: number, y: number}[]): Step[] => {
  const steps: Step[] = [];
  const sorted = [...points].sort((a, b) => a.x - b.x);

  const solve = (l: number, r: number) => {
    steps.push({
      description: `Finding convex hull for points from index ${l} to ${r}`,
      phase: 'DIVIDE',
      state: sorted,
      activeRange: [l, r],
    });

    if (r - l <= 2) {
      steps.push({
        description: `Base case: hull is just the points themselves`,
        phase: 'CONQUER',
        state: sorted,
        activeRange: [l, r],
      });
      return;
    }

    const mid = Math.floor((l + r) / 2);
    solve(l, mid);
    solve(mid + 1, r);

    steps.push({
      description: `Merging hulls using upper and lower tangents`,
      phase: 'COMBINE',
      state: sorted,
      activeRange: [l, r],
      highlightIndices: [mid],
    });
  };

  solve(0, sorted.length - 1);
  return steps;
};
