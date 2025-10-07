/*Создай компонент UserInfo, который принимает через props:

username

age

И выводит текст: "Имя: {username}, Возраст: {age}" внутри div. */

function UserInfo(props) {
  return (
    <>
      {" "}
      <p>
        Имя:{props.username},Возраст {props.age}
      </p>{" "}
    </>
  );
}
<UserInfo username={"Marat"} age={18} />;
