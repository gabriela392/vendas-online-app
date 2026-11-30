import { Table as TableAntD, type TableProps } from 'antd';

function Table<RecordType extends object>(props: TableProps<RecordType>) {
  return <TableAntD rowKey="id" {...props} />;
}

export default Table;
