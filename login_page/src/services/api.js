const users = [
  {
    id: "1",
    name: "Daniel",
    login: "killwar008",
    password: "121244",
  },
  {
    name: "Patricia",
    login: "paty1212",
    password: "12124408",
  },
  {
    name: "Gustavo",
    login: "mongekill",
    password: "325071",
  },
];

function autenticar(login, password) {
  for (const user of users) {
    if (user.login === login && user.password === password) {
      return { id: user.id, name: user.name };
    }
  }
  return null;
}

export default autenticar;
