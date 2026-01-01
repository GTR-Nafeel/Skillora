import { useLocation, Link } from "react-router-dom";
import { CircleChevronRight } from "lucide-react";

const PageBreadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const labelize = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, " ");

  return (
    <div className="breadcrumb-tabs-container mb-4 mt-4 d-flex flex-wrap align-items-center gap-2">
      <Link
        to="/"
        className={`breadcrumb-pill ${pathnames.length === 0 ? "active" : ""}`}
      >
        Home
      </Link>

      {pathnames.map((name, index) => {
        const routeTo = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;
        const label = labelize(name);

        return (
          <div key={index} className="d-flex align-items-center gap-2">
            <CircleChevronRight size={16} className="breadcrumb-icon" />
            <Link
              to={routeTo}
              className={`breadcrumb-pill ${isLast ? "active" : ""}`}
            >
              {label}
            </Link>
          </div>
        );
      })}
    </div>
  );
};

export default PageBreadcrumbs;
