import { Input, Popconfirm, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import Screen from '../../../shared/components/screen/Screen';
import { DisplayFlexJustifyBetween } from '../../../shared/components/styles/display.style';
import { LimitedContainer } from '../../../shared/components/styles/limited.styled';
import Button from '../../../shared/components/buttons/button/Button';
import Table from '../../../shared/components/table/Table';
import { UserTypeEnum } from '../../../shared/enums/userType.enum';
import { getUserInfoByToken } from '../../../shared/functions/connection/auth';
import type { CategoryType } from '../../../shared/types/CategoryType';
import { useCategory } from '../hooks/useCategory';
import { CategoryRoutesEnum } from '../routes';

const { Search } = Input;

const Category = () => {
  const { categories, handleOnChangeSearch, handleDeleteCategory } =
    useCategory();

  const navigate = useNavigate();
  const userType = useMemo(() => getUserInfoByToken()?.typeUser, []);
  const canManageCategories =
    userType === UserTypeEnum.Root || userType === UserTypeEnum.Admin;

  const handleOnClickCategory = () => {
    navigate(CategoryRoutesEnum.CATEGORY_INSERT);
  };

  const columns: ColumnsType<CategoryType> = useMemo(() => {
    const categoryColumns: ColumnsType<CategoryType> = [
      {
        title: 'Id',
        dataIndex: 'id',
        key: 'id',
      },
      {
        title: 'Nome',
        dataIndex: 'name',
        key: 'name',
        sorter: (a, b) => a.name.localeCompare(b.name),
      },
      {
        title: 'Produtos',
        dataIndex: 'amountProducts',
        key: 'amountProducts',
      },
    ];

    if (canManageCategories) {
      categoryColumns.push({
        title: 'Ações',
        key: 'actions',
        render: (_, category) => (
          <Space>
            <Button
              type="link"
              onClick={() =>
                navigate(
                  CategoryRoutesEnum.CATEGORY_EDIT.replace(
                    ':categoryId',
                    `${category.id}`,
                  ),
                )
              }
            >
              Editar
            </Button>
            <Popconfirm
              title="Excluir categoria"
              description={`Deseja excluir "${category.name}"?`}
              okText="Excluir"
              cancelText="Cancelar"
              onConfirm={() => handleDeleteCategory(category.id)}
            >
              <Button type="link" danger>
                Excluir
              </Button>
            </Popconfirm>
          </Space>
        ),
      });
    }

    return categoryColumns;
  }, [canManageCategories, handleDeleteCategory, navigate]);

  return (
    <Screen
      listBreadcrumb={[
        {
          name: 'HOME',
        },
        {
          name: 'CATEGORIAS',
        },
      ]}
    >
      <DisplayFlexJustifyBetween $margin="0px 0px 16px 0px">
        <LimitedContainer width={240}>
          <Search
            placeholder="Buscar categoria"
            onChange={(event) => handleOnChangeSearch(event.target.value)}
          />
        </LimitedContainer>

        <LimitedContainer width={120}>
          <Button type="primary" onClick={handleOnClickCategory}>
            Inserir
          </Button>
        </LimitedContainer>
      </DisplayFlexJustifyBetween>

      <Table columns={columns} dataSource={categories} />
    </Screen>
  );
};

export default Category;
