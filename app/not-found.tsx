import Link from "next/link";
export default function NotFound() {
    return (
        <section className="notFound">
            <h1>404</h1>
            <p>Товар не найден</p>
            <Link href="/">Вернуться на главную</Link>
        </section>
    );
}
