import { Link } from "react-router";
import { CINEMA } from "@/constants/cinema";
import styles from "./AboutPage.module.scss";

const FEATURES = [
  {
    title: "4 зали",
    text: "Від камерного залу на 84 місця до великого залу на 320 місць.",
  },
  { title: "IMAX Laser", text: "Лазерна проєкція у залі IMAX." },
  {
    title: "VIP-зал",
    text: "Крісла-реклайнери, пледи та обслуговування під час сеансу.",
  },
  {
    title: "Онлайн-квитки",
    text: "Обирайте місце на схемі залу та купуйте квиток без черг.",
  },
];

export function AboutPage() {
  return (
    <>
      <h1>Про кінотеатр</h1>
      <div className={styles.text}>
        <p>
          {CINEMA.name} працює з 2026 року. Ми показуємо світові премʼєри,
          українське кіно та авторські стрічки, проводимо фестивалі й спеціальні
          покази.
        </p>
        <p>Усі зали обладнані сучасною цифровою проєкцією та звуком.</p>
        <p className={styles.note}>
          Дані про фільми надає TMDB. Цей продукт використовує TMDB API.
        </p>
      </div>

      <ul className={styles.features}>
        {FEATURES.map((feature) => (
          <li key={feature.title} className={styles.feature}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </li>
        ))}
      </ul>

      <p>
        Детальніше про{" "}
        <Link to="/halls" className={styles.link}>
          зали
        </Link>{" "}
        та{" "}
        <Link to="/contacts" className={styles.link}>
          як нас знайти
        </Link>
        .
      </p>
    </>
  );
}
