import OrdersSlider from "@/components/Dashboard/OrdersSlider";

export default function Page() {
    return (
        <>
            <h1 className="h1">Привет 👋</h1>
            <section className="card"><h2 className="h2">Заказы</h2>
                <OrdersSlider/>
            </section>
            <br/>
            <section className="card"><h2 className="h2">Профиль</h2><p>Данные из БД</p></section>
            <br/>
            <section className="card"><h2 className="h2">Трансляция</h2><p>Только верстка</p></section>
            <br/>
            <section className="card"><h2 className="h2">Платежи</h2><p>Виджет фильтров</p></section>
        </>
    )
}
