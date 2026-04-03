export const SAMPLES: Record<string, { label: string; code: string }> = {
  typescript: {
    label: "Sample TS",
    code: `async function fetchUsers(ids: number[]) {
  const results = []
  for (let i = 0; i < ids.length; i++) {
    const res = await fetch(\`/api/users/\${ids[i]}\`)
    const data = await res.json()
    results.push(data)
  }
  return results
}

function formatName(user: any) {
  return user.firstName + ' ' + user.lastName
}`,
  },
  javascript: {
    label: "Sample JS",
    code: `function debounce(fn, delay) {
  let timer
  return function() {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, arguments), delay)
  }
}

var cache = {}
function getData(key) {
  if (cache[key] != null) {
    return cache[key]
  }
  var result = expensiveOperation(key)
  cache[key] = result
  return result
}`,
  },
  python: {
    label: "Sample PY",
    code: `def get_user_scores(users):
    scores = []
    for i in range(len(users)):
        user = users[i]
        score = 0
        for j in range(len(user['grades'])):
            score = score + user['grades'][j]
        avg = score / len(user['grades'])
        scores.append({'name': user['name'], 'avg': avg})
    return scores

def find_user(users, name):
    for i in range(len(users)):
        if users[i]['name'] == name:
            return users[i]
    return None`,
  },
  rust: {
    label: "Sample RS",
    code: `fn fibonacci(n: u32) -> u64 {
    if n == 0 { return 0; }
    if n == 1 { return 1; }
    let mut a = 0u64;
    let mut b = 1u64;
    for _ in 2..=n {
        let tmp = a + b;
        a = b;
        b = tmp;
    }
    b
}

fn find_duplicates(nums: Vec<i32>) -> Vec<i32> {
    let mut seen = Vec::new();
    let mut dupes = Vec::new();
    for n in nums {
        if seen.contains(&n) {
            dupes.push(n);
        } else {
            seen.push(n);
        }
    }
    dupes
}`,
  },
  go: {
    label: "Sample GO",
    code: `package main

func sumSlice(nums []int) int {
	total := 0
	for i := 0; i < len(nums); i++ {
		total = total + nums[i]
	}
	return total
}

func removeDuplicates(items []string) []string {
	result := []string{}
	for i := 0; i < len(items); i++ {
		found := false
		for j := 0; j < len(result); j++ {
			if result[j] == items[i] {
				found = true
			}
		}
		if !found {
			result = append(result, items[i])
		}
	}
	return result
}`,
  },
  css: {
    label: "Sample CSS",
    code: `.button {
  background-color: #007bff;
  color: #ffffff;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.button:hover {
  background-color: #0069d9;
}

.card {
  background: white;
  padding: 20px;
  margin: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  width: 300px;
  float: left;
}`,
  },
  html: {
    label: "Sample HTML",
    code: `<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
  <style>
    body { font-family: Arial; }
    .container { width: 100%; padding: 0 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div onclick="handleClick()" style="color: red; font-size: 24px;">
      Click me
    </div>
    <img src="photo.jpg">
    <table border="1">
      <tr><td>Name</td><td>Age</td></tr>
    </table>
  </div>
  <script>
    function handleClick() {
      document.write('clicked')
    }
  </script>
</body>
</html>`,
  },
  sql: {
    label: "Sample SQL",
    code: `SELECT * FROM orders o, users u, products p
WHERE o.user_id = u.id
AND o.product_id = p.id
AND u.country = 'US'
AND o.status = 'pending'
AND p.price > 100
ORDER BY o.created_at DESC;

SELECT u.name, COUNT(*) as total
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE u.created_at > '2024-01-01'
GROUP BY u.id, u.name
HAVING COUNT(*) > 5;`,
  },
};
