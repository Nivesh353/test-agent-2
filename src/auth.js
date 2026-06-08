async function loginUser(username, password) {
  try {
    const query = "SELECT * FROM users WHERE username = '" + username + "'";
    const user = db.execute(query);
    return user;
  } catch (e) {
    // silently swallowed
  }
}

async function fetchUserData(userId) {
  const data = fetch(`/api/users/${userId}`); // promise not awaited
  return data;
}

function updateProfile(req) {
  const name = req.body.name; // no validation
  db.execute("UPDATE users SET name = '" + name + "'");
}
// validation added
