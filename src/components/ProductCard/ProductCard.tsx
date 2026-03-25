import Image from "next/image";
import Link from "next/link";
import styles from "./ProductCard.module.css";

export type ProductCardProps = {
  id: string | number;
  title: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  installments?: {
    count: number;
    amount: number;
    interestFree?: boolean;
  };
  image: string;
  href?: string;
  freeShipping?: boolean;
  isFeatured?: boolean;
  rating?: {
    score: number; // 1-5
    count: number;
  };
  condition?: "new" | "used";
  seller?: string;
  badge?: string; // e.g. "MÁS VENDIDO", "OFERTA DEL DÍA"
};

export default function ProductCard({
  title,
  price,
  originalPrice,
  discountPercent,
  installments,
  image,
  href = "#",
  freeShipping = false,
  isFeatured = false,
  rating,
  condition,
  seller,
  badge,
}: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);

  const formattedOriginal = originalPrice
    ? new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(originalPrice)
    : null;

  const formattedInstallment = installments
    ? new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(installments.amount)
    : null;

  const renderStars = (score: number) => {
    return Array.from({ length: 5 }, (_, i) => {
      const filled = i < Math.floor(score);
      const half = !filled && i < score;
      const starClassName = `${styles["ml-star"]} ${filled ? styles["ml-star--filled"] : half ? styles["ml-star--half"] : styles["ml-star--empty"]}`;
      return (
        <span key={i} className={starClassName}>
          ★
        </span>
      );
    });
  };

  return (
    <Link href={href} className={styles["ml-card"]} aria-label={title}>
      {badge && <span className={styles["ml-card__badge"]}>{badge}</span>}
      {isFeatured && !badge && (
        <span className={`${styles["ml-card__badge"]} ${styles["ml-card__badge--featured"]}`}>DESTACADO</span>
      )}

      <div className={styles["ml-card__image-wrapper"]}>
        <Image
          src={image}
          alt={title}
          fill
          className="ml-card__image"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>

      <div className={styles["ml-card__body"]}>
        {condition && (
          <span className={styles["ml-card__condition"]}>
            {condition === "new" ? "Nuevo" : "Usado"}
          </span>
        )}

        <h3 className={styles["ml-card__title"]}>{title}</h3>

        <div className={styles["ml-card__pricing"]}>
          {formattedOriginal && discountPercent && (
            <div className={styles["ml-card__original-row"]}>
              <span className={styles["ml-card__original-price"]}>{formattedOriginal}</span>
              <span className={styles["ml-card__discount"]}>{discountPercent}% OFF</span>
            </div>
          )}
          <span className={styles["ml-card__price"]}>{formattedPrice}</span>

          {installments && formattedInstallment && (
            <p className={styles["ml-card__installments"]}>
              {installments.count}x {formattedInstallment}
              {installments.interestFree && (
                <span className="ml-card__interest-free"> sin interés</span>
              )}
            </p>
          )}
        </div>

        {freeShipping && (
          <p className={styles["ml-card__shipping"]}>
            <svg
              className={styles["ml-card__shipping-icon"]}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 3h15v13H1z" />
              <path d="M16 8h4l3 3v5h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            Envío gratis
          </p>
        )}

        {rating && (
          <div className={styles["ml-card__rating"]} aria-label={`${rating.score} de 5 estrellas`}>
            <span className={styles["ml-card__stars"]}>{renderStars(rating.score)}</span>
            <span className={styles["ml-card__rating-count"]}>({rating.count})</span>
          </div>
        )}

        {seller && (
          <p className={styles["ml-card__seller"]}>por {seller}</p>
        )}
      </div>
    </Link>
  );
}
