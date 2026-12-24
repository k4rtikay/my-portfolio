import { ProgressiveBlur } from "./header";
import styles from "./banner.module.css";

export function Banner() {
    return (
        <div aria-hidden="true" className={styles.banner}>
            <div className={styles.sky} />
            <ProgressiveBlur
                direction="bottom"
                blurLayers={6}
                blurIntensity={2}
                className="absolute inset-x-0 bottom-0 h-3/5"
            />
        </div>
    );
}
