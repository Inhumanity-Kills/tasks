/*Создай компонент Product, который принимает через props:

name

price

И выводит текст: "Товар: {name}, Цена: {price}₽" внутри div.*/
function Product(props) {
    return (
        <>
       <p>Имя:{props.name},Цена:{props.price}$</p>
        </>
    )
}
<Product name = {'Компьютер'} price = {100000} />
