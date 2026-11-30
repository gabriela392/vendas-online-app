import { Breadcrumb as BreadcrumbAntd } from 'antd';
import { useNavigate } from 'react-router-dom';

export interface ListBreadcrumb {
  name: string;
  navigateTo?: string;
}

interface BreadcrumbProps {
  listBreadcrumb: ListBreadcrumb[];
}

const Breadcrumb = ({ listBreadcrumb }: BreadcrumbProps) => {
  const navigate = useNavigate();

  const handleGoToClick = (navigateTo: string) => {
    navigate(navigateTo);
  };

  return (
    <BreadcrumbAntd
      items={listBreadcrumb.map(({ name, navigateTo }) => ({
        title: navigateTo ? (
          <a onClick={() => handleGoToClick(navigateTo)}>{name}</a>
        ) : (
          name
        ),
      }))}
    />
  );
};

export default Breadcrumb;
