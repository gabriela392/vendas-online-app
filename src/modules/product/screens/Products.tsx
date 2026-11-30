import { Input, Popconfirm, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo } from 'react';

import Button from '../../../shared/components/buttons/button/Button';
import Screen from '../../../shared/components/screen/Screen';
import { DisplayFlexJustifyBetween } from '../../../shared/components/styles/display.style';
import { LimitedContainer } from '../../../shared/components/styles/limited.styled';
import Table from '../../../shared/components/table/Table';
import { UserTypeEnum } from '../../../shared/enums/userType.enum';
import { getUserInfoByToken } from '../../../shared/functions/connection/auth';
import { convertNumberToMoney } from '../../../shared/functions/connection/money';
import type { ProductType } from '../../../shared/types/ProductType';
import CategoryColumn from '../components/CategoryColumm';
import TooltipImage from '../components/TooltipImage';
import { useProduct } from '../hooks/useProduct';

const { Search } = Input;

const Product = () => {
  const {
    productsFiltered,
    handleOnClickInsert,
    onSearch,
    handleDeleteProduct,
    handleEditProduct,
  } = useProduct();

  const userType = useMemo(() => getUserInfoByToken()?.typeUser, []);
  const canManageProducts =
    userType === UserTypeEnum.Root || userType === UserTypeEnum.Admin;

  const columns: ColumnsType<ProductType> = useMemo(() => {
    const productColumns: ColumnsType<ProductType> = [
      {
        title: 'Id',
        dataIndex: 'id',
        key: 'id',
        render: (_, product) => <TooltipImage product={product} />,
      },
      {
        title: 'Nome',
        dataIndex: 'name',
        key: 'name',
        sorter: (a, b) => a.name.localeCompare(b.name),
        render: (text) => <a>{text}</a>,
      },
      {
        title: 'Categoria',
        dataIndex: 'category',
        key: 'category',
        render: (_, product) => <CategoryColumn category={product.category} />,
      },
      {
        title: 'Preço',
        dataIndex: 'price',
        key: 'price',
        render: (_, product) => (
          <a>{convertNumberToMoney(product.price ?? 0)}</a>
        ),
      },
    ];

    if (canManageProducts) {
      productColumns.push({
        title: 'Ações',
        key: 'actions',
        render: (_, product) => (
          <Space size={12}>
            <Button type="link" onClick={() => handleEditProduct(product.id)}>
              Editar
            </Button>
            <Popconfirm
              title="Excluir produto"
              description={`Deseja excluir "${product.name}"?`}
              okText="Excluir"
              cancelText="Cancelar"
              onConfirm={() => handleDeleteProduct(product.id)}
            >
              <Button type="link" danger>
                Deletar
              </Button>
            </Popconfirm>
          </Space>
        ),
      });
    }

    return productColumns;
  }, [canManageProducts, handleDeleteProduct, handleEditProduct]);

  return (
    <Screen
      listBreadcrumb={[
        {
          name: 'HOME',
        },
        {
          name: 'PRODUTOS',
        },
      ]}
    >
      <DisplayFlexJustifyBetween $margin="0px 0px 16px 0px">
        <LimitedContainer width={240}>
          <Search
            placeholder="Buscar produto"
            onSearch={onSearch}
            enterButton
          />
        </LimitedContainer>

        <LimitedContainer width={120}>
          <Button type="primary" onClick={handleOnClickInsert}>
            Inserir
          </Button>
        </LimitedContainer>
      </DisplayFlexJustifyBetween>
      <Table columns={columns} dataSource={productsFiltered} />
    </Screen>
  );
};

export default Product;
