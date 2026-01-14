import { CardContent } from '../types';

export const SOLUTIONS: Record<string, CardContent> = {
  // --- Array / String ---
  "88": {
    pythonCode: `def merge(nums1, m, nums2, n):
    # Start pointers at the end of the data in both arrays
    p1 = m - 1
    p2 = n - 1
    # Pointer for the very end of nums1 (total capacity)
    p = m + n - 1

    # Compare elements from the back and fill nums1 from right to left
    while p1 >= 0 and p2 >= 0:
        if nums1[p1] > nums2[p2]:
            nums1[p] = nums1[p1]
            p1 -= 1
        else:
            nums1[p] = nums2[p2]
            p2 -= 1
        p -= 1

    # If nums2 still has elements, copy them over
    # (If nums1 has leftovers, they are already in place)
    nums1[:p2 + 1] = nums2[:p2 + 1]`,
    javaCode: `class Solution {
    public void merge(int[] nums1, int m, int[] nums2, int n) {
        int p1 = m - 1;
        int p2 = n - 1;
        int p = m + n - 1;

        while (p1 >= 0 && p2 >= 0) {
            if (nums1[p1] > nums2[p2]) {
                nums1[p] = nums1[p1];
                p1--;
            } else {
                nums1[p] = nums2[p2];
                p2--;
            }
            p--;
        }

        // Copy remaining elements from nums2 if any
        while (p2 >= 0) {
            nums1[p] = nums2[p2];
            p2--;
            p--;
        }
    }
}`,
    keyIntuition: "The 'aha' moment is realizing that `nums1` has empty space at the BACK. If we try to merge from the front, we'd have to constantly shift elements to make room, which is O(n^2) or O(n) space. By filling from the back (indices `m+n-1` down to `0`), we guarantee that we never overwrite a value in `nums1` that we haven't processed yet. We're essentially building the sorted array in reverse.",
    timeComplexity: "O(m + n) - We traverse both arrays once.",
    spaceComplexity: "O(1) - The sorting happens in-place within the `nums1` array."
  },
  "27": {
    pythonCode: `def removeElement(nums, val):
    writer = 0
    
    # Reader scans every element
    for reader in range(len(nums)):
        if nums[reader] != val:
            # Only copy 'valid' elements to the writer position
            nums[writer] = nums[reader]
            writer += 1
            
    return writer`,
    javaCode: `class Solution {
    public int removeElement(int[] nums, int val) {
        int writer = 0;
        for (int reader = 0; reader < nums.length; reader++) {
            if (nums[reader] != val) {
                nums[writer] = nums[reader];
                writer++;
            }
        }
        return writer;
    }
}`,
    keyIntuition: "Think of this as filtering the array. We maintain two pointers: a `reader` that looks at every element, and a `writer` that marks the end of the 'clean' array. When the `reader` sees a number that is NOT the target `val`, we copy it to the `writer`'s position and increment the `writer`. If it IS `val`, we just ignore it. The `writer` index effectively counts the new length.",
    timeComplexity: "O(n) - Single pass through the array.",
    spaceComplexity: "O(1) - Modification is done in-place."
  },
  "26": {
    pythonCode: `def removeDuplicates(nums):
    if not nums: return 0
    
    insert_index = 1
    
    # Start from 2nd element
    for i in range(1, len(nums)):
        # Compare with the last unique element we found
        if nums[i] != nums[i-1]:
            nums[insert_index] = nums[i]
            insert_index += 1
            
    return insert_index`,
    javaCode: `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length == 0) return 0;
        
        int insertIndex = 1;
        for (int i = 1; i < nums.length; i++) {
            // Since array is sorted, duplicates are adjacent
            if (nums[i] != nums[i - 1]) {
                nums[insertIndex] = nums[i];
                insertIndex++;
            }
        }
        return insertIndex;
    }
}`,
    keyIntuition: "The array is SORTED, which guarantees that all duplicate values are grouped together. We can keep a pointer `insertIndex` that tells us where the next unique number belongs. We iterate through the array, and whenever the current number is different from the previous one, it means we've found a new unique number. We place it at `insertIndex` and move the pointer forward.",
    timeComplexity: "O(n) - Single pass.",
    spaceComplexity: "O(1) - In-place modification."
  },
  "80": {
    pythonCode: `def removeDuplicates(nums):
    if len(nums) <= 2: return len(nums)
    
    # Ptr for where to place the next allowed number
    index = 2
    
    for i in range(2, len(nums)):
        # Check against the number 2 spots back. 
        # If nums[i] is different from nums[index-2], 
        # it means we haven't used this number twice yet.
        if nums[i] != nums[index - 2]:
            nums[index] = nums[i]
            index += 1
            
    return index`,
    javaCode: `class Solution {
    public int removeDuplicates(int[] nums) {
        if (nums.length <= 2) return nums.length;
        
        int index = 2;
        for (int i = 2; i < nums.length; i++) {
            if (nums[i] != nums[index - 2]) {
                nums[index] = nums[i];
                index++;
            }
        }
        return index;
    }
}`,
    keyIntuition: "This is an extension of 'Remove Duplicates I'. Instead of ensuring a number is different from the *previous* one, we ensure it's different from the one *two spots back* in our new, clean array. This allows duplicates to exist (e.g., [1, 1]) but prevents triplicates. If `nums[i] == nums[index-2]`, adding `nums[i]` would create a third copy, so we skip it.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "169": {
    pythonCode: `def majorityElement(nums):
    candidate = None
    count = 0
    
    for num in nums:
        if count == 0:
            candidate = num
        
        count += (1 if num == candidate else -1)
            
    return candidate`,
    javaCode: `class Solution {
    public int majorityElement(int[] nums) {
        int candidate = nums[0];
        int count = 0;
        
        for (int num : nums) {
            if (count == 0) {
                candidate = num;
            }
            if (num == candidate) {
                count++;
            } else {
                count--;
            }
        }
        return candidate;
    }
}`,
    keyIntuition: "This uses the **Boyer-Moore Voting Algorithm**. Imagine the numbers are fighting. The majority element exists more than N/2 times, meaning it has more troops than all other numbers combined. If we pair up different numbers and have them 'kill' each other (decrement count), the majority element is mathematically guaranteed to be the last one standing.",
    timeComplexity: "O(n) - Single pass.",
    spaceComplexity: "O(1) - Only two variables used."
  },
  "189": {
    pythonCode: `def rotate(nums, k):
    n = len(nums)
    k %= n  # Normalize k
    
    def reverse(start, end):
        while start < end:
            nums[start], nums[end] = nums[end], nums[start]
            start += 1
            end -= 1
            
    # 1. Reverse entire array
    reverse(0, n - 1)
    # 2. Reverse first k elements
    reverse(0, k - 1)
    # 3. Reverse remaining n-k elements
    reverse(k, n - 1)`,
    javaCode: `class Solution {
    public void rotate(int[] nums, int k) {
        int n = nums.length;
        k %= n;
        reverse(nums, 0, n - 1);
        reverse(nums, 0, k - 1);
        reverse(nums, k, n - 1);
    }
    
    private void reverse(int[] nums, int start, int end) {
        while (start < end) {
            int temp = nums[start];
            nums[start] = nums[end];
            nums[end] = temp;
            start++;
            end--;
        }
    }
}`,
    keyIntuition: "The trick is using reversals to move blocks of data. Think of the array as two parts: the end part that needs to come to front (size k), and the front part that goes to back (size n-k). \n1. Reversing the *entire* array swaps these two blocks but puts their internal elements in reverse order.\n2. Reversing the first `k` elements fixes the first block.\n3. Reversing the rest fixes the second block.",
    timeComplexity: "O(n) - We touch each element a constant number of times.",
    spaceComplexity: "O(1) - Done in-place."
  },
  "121": {
    pythonCode: `def maxProfit(prices):
    min_price = float('inf')
    max_profit = 0
    
    for price in prices:
        if price < min_price:
            min_price = price
        elif price - min_price > max_profit:
            max_profit = price - min_price
            
    return max_profit`,
    javaCode: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        
        for (int price : prices) {
            if (price < minPrice) {
                minPrice = price;
            } else if (price - minPrice > maxProfit) {
                maxProfit = price - minPrice;
            }
        }
        return maxProfit;
    }
}`,
    keyIntuition: "To maximize profit, you want to buy at the lowest point seen *so far* and sell at the highest point *after* that. As we walk through the array, we simply keep track of the minimum price we've encountered. For every price, we ask: 'If I bought at the lowest price seen before today and sold today, how much would I make?' We keep the maximum of these values.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "55": {
    pythonCode: `def canJump(nums):
    goal = len(nums) - 1
    
    # Iterate backwards from the second-to-last element
    for i in range(len(nums) - 2, -1, -1):
        # If we can jump from i to the current goal (or past it)
        if i + nums[i] >= goal:
            goal = i  # Shift the goal post closer
            
    return goal == 0`,
    javaCode: `class Solution {
    public boolean canJump(int[] nums) {
        int goal = nums.length - 1;
        for (int i = nums.length - 2; i >= 0; i--) {
            if (i + nums[i] >= goal) {
                goal = i;
            }
        }
        return goal == 0;
    }
}`,
    keyIntuition: "Greedy approach working **backwards**. Instead of asking 'Where can I reach from start?', ask 'From where can I reach the end?'. If I'm at index `i` and can jump far enough to reach the current `goal`, then index `i` becomes the new `goal`. If by the end of the loop our `goal` is 0, it means there is a valid chain of jumps from start to finish.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "238": {
    pythonCode: `def productExceptSelf(nums):
    n = len(nums)
    res = [1] * n
    
    # Left Pass: Calculate prefix products
    prefix = 1
    for i in range(n):
        res[i] = prefix
        prefix *= nums[i]
        
    # Right Pass: Calculate suffix products and multiply
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
        
    return res`,
    javaCode: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] res = new int[n];
        
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            res[i] = prefix;
            prefix *= nums[i];
        }
        
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suffix;
            suffix *= nums[i];
        }
        return res;
    }
}`,
    keyIntuition: "We can't use division. Instead, realize that the product of everything except `nums[i]` is simply `(Product of all nums to the left of i)` * `(Product of all nums to the right of i)`. We can calculate all left-products in one forward pass and store them. Then, we do a backward pass to calculate right-products and multiply them with the stored left-products on the fly.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1) (Output array doesn't count towards auxiliary space)"
  },

  // --- Two Pointers ---
  "125": {
    pythonCode: `def isPalindrome(s):
    l, r = 0, len(s) - 1
    
    while l < r:
        # Move left ptr forward if not alphanumeric
        while l < r and not s[l].isalnum():
            l += 1
        # Move right ptr backward if not alphanumeric
        while l < r and not s[r].isalnum():
            r -= 1
            
        if s[l].lower() != s[r].lower():
            return False
            
        l += 1
        r -= 1
        
    return True`,
    javaCode: `class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) {
                l++;
            }
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) {
                r--;
            }
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }
}`,
    keyIntuition: "Classic **Two Pointer** technique. One pointer starts at the beginning, the other at the end. We move them towards the center. If we encounter space/punctuation, we skip it. When both pointers are on valid characters, we compare them. If they don't match, it's not a palindrome. If pointers meet, it is.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "167": {
    pythonCode: `def twoSum(numbers, target):
    l, r = 0, len(numbers) - 1
    
    while l < r:
        curSum = numbers[l] + numbers[r]
        
        if curSum == target:
            return [l + 1, r + 1]
        elif curSum > target:
            r -= 1 # Sum too big, need smaller number
        else:
            l += 1 # Sum too small, need bigger number`,
    javaCode: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int l = 0, r = numbers.length - 1;
        while (l < r) {
            int sum = numbers[l] + numbers[r];
            if (sum == target) return new int[]{l + 1, r + 1};
            else if (sum > target) r--;
            else l++;
        }
        return new int[]{-1, -1};
    }
}`,
    keyIntuition: "Because the array is **sorted**, we have directionality. If `sum(left, right) > target`, we know we must reduce the sum, and the only way to do that is to pick a smaller number on the right (decrement `r`). If the sum is too small, we need a larger number from the left (increment `l`). This allows us to find the pair in linear time.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "11": {
    pythonCode: `def maxArea(height):
    l, r = 0, len(height) - 1
    max_area = 0
    
    while l < r:
        width = r - l
        # Area limited by the shorter line
        current_area = width * min(height[l], height[r])
        max_area = max(max_area, current_area)
        
        # Greedy: To find a potentially larger area,
        # we MUST move away from the shorter line.
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
            
    return max_area`,
    javaCode: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1;
        int maxArea = 0;
        
        while (l < r) {
            int w = r - l;
            int h = Math.min(height[l], height[r]);
            maxArea = Math.max(maxArea, w * h);
            
            if (height[l] < height[r]) {
                l++;
            } else {
                r--;
            }
        }
        return maxArea;
    }
}`,
    keyIntuition: "Water area is determined by `width * height_of_shorter_line`. Starting with maximum width (pointers at ends), we want to see if we can get a better height. If we move the pointer of the *taller* line, the area can only shrink (width decreases, height stays same or decreases). The only way to potentially get a larger area is to discard the *shorter* line in hopes of finding a taller one further in.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },

  // --- Sliding Window ---
  "209": {
    pythonCode: `def minSubArrayLen(target, nums):
    l = 0
    total = 0
    min_len = float('inf')
    
    for r in range(len(nums)):
        total += nums[r]
        
        # Shrink window from left as long as sum is valid
        while total >= target:
            min_len = min(min_len, r - l + 1)
            total -= nums[l]
            l += 1
            
    return min_len if min_len != float('inf') else 0`,
    javaCode: `class Solution {
    public int minSubArrayLen(int target, int[] nums) {
        int l = 0;
        int total = 0;
        int minLen = Integer.MAX_VALUE;
        
        for (int r = 0; r < nums.length; r++) {
            total += nums[r];
            while (total >= target) {
                minLen = Math.min(minLen, r - l + 1);
                total -= nums[l];
                l++;
            }
        }
        return minLen == Integer.MAX_VALUE ? 0 : minLen;
    }
}`,
    keyIntuition: "Use a **variable-size sliding window**. We expand the window by moving `right` to include numbers until the sum `>= target`. Once valid, we try to optimize (shrink) the window by moving `left` forward to find the minimal length for that specific ending point. We repeat this process across the array.",
    timeComplexity: "O(n) - Each element is added and removed at most once.",
    spaceComplexity: "O(1)"
  },
  "3": {
    pythonCode: `def lengthOfLongestSubstring(s):
    seen = {} # char -> index
    l = 0
    max_len = 0
    
    for r in range(len(s)):
        char = s[r]
        # If char in window, move left to bypass previous occurrence
        if char in seen and seen[char] >= l:
            l = seen[char] + 1
            
        seen[char] = r
        max_len = max(max_len, r - l + 1)
        
    return max_len`,
    javaCode: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> seen = new HashMap<>();
        int l = 0;
        int maxLen = 0;
        
        for (int r = 0; r < s.length(); r++) {
            char c = s.charAt(r);
            if (seen.containsKey(c)) {
                // Ensure l never moves backwards
                l = Math.max(l, seen.get(c) + 1);
            }
            seen.put(c, r);
            maxLen = Math.max(maxLen, r - l + 1);
        }
        return maxLen;
    }
}`,
    keyIntuition: "We maintain a window `[l, r]` containing only unique characters. As we expand `r`, if we see a duplicate character, we can't just increment `l` by 1. We must jump `l` directly to the index *after* the previous occurrence of that character. A Map helps us instantly find that index.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(min(m, n)) - Size of the character set."
  },

  // --- Hashmap ---
  "383": {
    pythonCode: `from collections import Counter
def canConstruct(ransomNote, magazine):
    mag_counts = Counter(magazine)
    
    for char in ransomNote:
        if mag_counts[char] <= 0:
            return False
        mag_counts[char] -= 1
        
    return True`,
    javaCode: `class Solution {
    public boolean canConstruct(String ransomNote, String magazine) {
        int[] counts = new int[26];
        for (char c : magazine.toCharArray()) counts[c - 'a']++;
        
        for (char c : ransomNote.toCharArray()) {
            if (counts[c - 'a'] == 0) return false;
            counts[c - 'a']--;
        }
        return true;
    }
}`,
    keyIntuition: "This is a simple frequency counting problem. We need to ensure that for every character in `ransomNote`, the `magazine` has at least that many occurrences. We build a frequency map (or array for generic ASCII) of the magazine, then subtract counts as we process the note.",
    timeComplexity: "O(m + n)",
    spaceComplexity: "O(1) - Fixed size alphabet."
  },
  "1": {
    pythonCode: `def twoSum(nums, target):
    seen = {} # val -> index
    
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
        
    return []`,
    javaCode: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (seen.containsKey(complement)) {
                return new int[]{seen.get(complement), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
    keyIntuition: "Brute force checks every pair (O(n^2)). To optimize, we can check for the existence of the partner element (`target - current`) in O(1) time using a HashMap. As we iterate, we store `value -> index` in the map. If the complement exists in the map, we found our pair.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)"
  },
  "49": {
    pythonCode: `from collections import defaultdict
def groupAnagrams(strs):
    groups = defaultdict(list)
    
    for s in strs:
        # Create a key. Sorting string is O(k log k)
        # Key must be immutable (tuple)
        key = tuple(sorted(s))
        groups[key].append(s)
        
    return list(groups.values())`,
    javaCode: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        
        for (String s : strs) {
            char[] ca = s.toCharArray();
            Arrays.sort(ca);
            String key = new String(ca);
            
            groups.putIfAbsent(key, new ArrayList<>());
            groups.get(key).add(s);
        }
        return new ArrayList<>(groups.values());
    }
}`,
    keyIntuition: "Anagrams contain the same characters. If we sort two anagrams, they become identical strings (e.g., 'eat' and 'tea' both become 'aet'). We can use this sorted version as a **key** in a Hash Map to group all original strings together.",
    timeComplexity: "O(n * k log k) where k is max string length.",
    spaceComplexity: "O(n * k)"
  },
  "20": {
    pythonCode: `def isValid(s):
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    
    for char in s:
        if char in mapping:
            # It's a closing bracket
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            # It's an opening bracket
            stack.append(char)
            
    return not stack`,
    javaCode: `class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`,
    keyIntuition: "Use a **Stack** to handle the nested structure. When we see an opener, we promise to close it later, so we push it (or its expected closer) onto the stack. When we see a closer, it MUST match the most recent promise (top of stack). If stack is empty or mismatch, it's invalid. At the end, stack must be empty.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)"
  },
  "141": {
    pythonCode: `def hasCycle(head):
    slow, fast = head, head
    
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        
        if slow == fast:
            return True
            
    return False`,
    javaCode: `public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }
}`,
    keyIntuition: "Think of a race track. If `fast` runs twice as fast as `slow`, and there is a loop (cycle), `fast` will eventually lap `slow` and they will meet. If there is no loop, `fast` will reach the finish line (null) before they ever meet.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "206": {
    pythonCode: `def reverseList(head):
    prev = None
    curr = head
    
    while curr:
        temp = curr.next  # Save next node
        curr.next = prev  # Reverse pointer
        prev = curr       # Move prev forward
        curr = temp       # Move curr forward
        
    return prev`,
    javaCode: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode temp = curr.next;
            curr.next = prev;
            prev = curr;
            curr = temp;
        }
        return prev;
    }
}`,
    keyIntuition: "We need to change the direction of arrows. For each node, we save where we were going (`curr.next`), point backwards to where we came from (`prev`), and then shift our frame of reference forward. `prev` effectively becomes the new head of the reversed portion as we go.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  },
  "104": {
    pythonCode: `def maxDepth(root):
    if not root:
        return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
    javaCode: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
    keyIntuition: "This is a classic recursive definition. The height of a tree is 1 (the root itself) plus the height of the taller of its two children. If a node is null, its height is 0. We simply traverse down and bubble up the counts.",
    timeComplexity: "O(n) - Visit every node.",
    spaceComplexity: "O(h) - Stack depth equals tree height."
  },
  "226": {
    pythonCode: `def invertTree(root):
    if not root:
        return None
        
    # Swap children
    root.left, root.right = root.right, root.left
    
    # Recurse
    invertTree(root.left)
    invertTree(root.right)
    
    return root`,
    javaCode: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;
        
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;
        
        invertTree(root.left);
        invertTree(root.right);
        return root;
    }
}`,
    keyIntuition: "To invert a tree, every node must swap its left and right children. We can do this recursively. For the current node, swap its kids, then tell the kids to go invert their own subtrees.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)"
  }
};
