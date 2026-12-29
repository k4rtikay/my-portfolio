import { ProgressiveBlur } from "./header";
import { CloudSky } from "./cloud-sky";
import styles from "./banner.module.css";

export function Banner() {
    return (
        <div aria-hidden="true" className={styles.banner}>
            <CloudSky />
            <ProgressiveBlur
                direction="bottom"
                blurLayers={6}
                blurIntensity={2}
                className="absolute inset-x-0 bottom-0 h-3/5"
            />
        </div>
    );
}
