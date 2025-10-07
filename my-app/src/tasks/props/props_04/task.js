/* Создай два компонента: UserCard и UserList.

UserCard

Принимает пропсы: name (строка), age (число), isAdmin (булевое).

Выводит информацию в формате:

UserList

Принимает проп users — массив объектов с полями {name, age, isAdmin}.

Рендерит список UserCard для каждого пользователя.*/

function UserCard(props) {
  return (
    <>
      <div>
        {props.name} - {props.age} - {props.isAdmin && "- Администратор"}
      </div>
    </>
  );
}
function UserList(props) {
  const arr = [
    { name: "Alice", age: 25, isAdmin: true },
    { name: "John", age: 35, isAdmin: true },
    { name: "Masha", age: 15, isAdmin: false },
  ];
  return (
    <>
      {arr.map((user, index) => (
        <UserCard
          key={index}
          name={user.name}
          age={user.age}
          isAdmin={user.isAdmin}
        />
      ))}
    </>
  );
}
