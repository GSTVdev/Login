const users = [
  {
    name: "Daniel",
    login: "danielgukillwar008@gmail.com",
    password: "killwar008",
  },
];

function autenticar(login, password) {
  for (const user of users) {
    if (user.login === login && user.password === password) {
      return { name: user.name };
    }
  }
  return null;
}

export default autenticar;
