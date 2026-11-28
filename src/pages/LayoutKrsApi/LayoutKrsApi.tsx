import { Suspense } from "react";
import { Outlet } from "react-router";
import { Loader } from "../../components/CustomControls/Loader/Loader.tsx";
import { NavigationApiKrs } from "../../components/NavigationApiKrs/NavigationApiKrs.tsx";
import styles from "./LayoutKrsApi.module.scss";

export function LayoutKrsApi() {
  return (
    <div className={styles.site}>
      <header className={styles.siteHeader}>
        <NavigationApiKrs />
      </header>

      <div className={`${styles.pageContainer} `}>
        <main id="main-content" tabIndex={-1} className={styles.mainContent}>
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
