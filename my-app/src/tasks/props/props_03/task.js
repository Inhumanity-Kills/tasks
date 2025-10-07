/* Создай компонент Book, который принимает через props:

title

author

И отображает текст: "Книга: {title}, Автор: {author}" внутри div.*/

function Book(props) {
  return (
    <>
        <p>Книга: {props.title}, Автор: {props.author}</p>
    </>
  )
}
<Book title = {'НЕГРЫ'} author = {'ya'} />