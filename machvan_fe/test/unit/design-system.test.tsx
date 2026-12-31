import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  Button,
  Checkbox,
  MultiSelect,
  Progress,
  SegmentedControl,
  Switch,
  Tabs,
} from '@/components/ui';
import { EmptyState, ErrorState, LoadingState } from '@/components/common';
import { AdminSubmenu } from '@/components/layout/admin-submenu';
import { navigation } from '@/config/navigation';
import ErrorPage from '@/app/error';
describe('Mạch Văn design system', () => {
  afterEach(cleanup);
  it('uses semantic variants and native disabled controls', () => {
    const onClick = vi.fn();
    render(
      <Button variant="danger" disabled onClick={onClick}>
        Xóa
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Xóa' });
    expect(button).toHaveClass('bg-danger');
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
  it('distinguishes loading, no results and errors with a real retry', () => {
    const retry = vi.fn();
    const { rerender } = render(<LoadingState />);
    expect(screen.getByRole('status')).toHaveTextContent('Đang tải');
    rerender(<EmptyState filtered />);
    expect(screen.getByRole('status')).toHaveTextContent('Không tìm thấy kết quả');
    rerender(<ErrorState onRetry={retry} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Thử lại' }));
    expect(retry).toHaveBeenCalledOnce();
  });
  it('renders only navigation items supplied by authorization', () => {
    render(<AdminSubmenu items={[navigation[1]]} />);
    expect(screen.getByRole('link', { name: 'Vai trò' })).toHaveAttribute('href', '/admin/roles');
    expect(screen.queryByRole('link', { name: 'Tài khoản' })).not.toBeInTheDocument();
  });
  it('supports native controls and controlled selection', () => {
    const select = vi.fn();
    render(
      <>
        <Checkbox aria-label="Chọn" />
        <Switch aria-label="Bật" />
        <MultiSelect
          label="Quyền"
          options={[{ value: 'read', label: 'Đọc' }]}
          value={[]}
          onChange={select}
        />
        <SegmentedControl
          label="Kiểu"
          options={[
            { value: 'a', label: 'A' },
            { value: 'b', label: 'B' },
          ]}
          value="a"
          onChange={select}
        />
        <Progress label="Đang xử lý" value={130} />
      </>,
    );
    fireEvent.click(screen.getByRole('checkbox', { name: 'Đọc' }));
    expect(select).toHaveBeenCalledWith(['read']);
    fireEvent.click(screen.getByRole('radio', { name: 'B' }));
    expect(select).toHaveBeenCalledWith('b');
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '100');
    expect(screen.getByRole('switch')).toBeInTheDocument();
  });
  it('shows a safe 500 fallback with a real retry action', () => {
    const retry = vi.fn();
    render(<ErrorPage error={new Error('private data')} retry={retry} reset={vi.fn()} />);
    expect(screen.getByRole('heading', { name: 'Hệ thống đang gặp sự cố' })).toBeInTheDocument();
    expect(screen.queryByText('private data')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Thử lại' }));
    expect(retry).toHaveBeenCalledOnce();
  });
  it('supports keyboard tab navigation', () => {
    const onChange = vi.fn();
    render(
      <Tabs
        label="Thông tin"
        tabs={[
          { id: 'a', label: 'A', content: 'Nội dung A' },
          { id: 'b', label: 'B', content: 'Nội dung B' },
        ]}
        value="a"
        onChange={onChange}
      />,
    );
    fireEvent.keyDown(screen.getByRole('tab', { name: 'A' }), { key: 'ArrowRight' });
    expect(onChange).toHaveBeenCalledWith('b');
    expect(screen.getByRole('tab', { name: 'B' })).toHaveFocus();
  });
});
