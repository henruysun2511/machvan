'use client';

import { useEffect } from 'react';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Checkbox, Button, Dialog, DropdownSelect, FormField, Input, Textarea } from '@/components/ui';
import { applyFormApiError } from '@/lib/form-error';
import { getApiErrorCode } from '@/lib/api-error';
import { productFormSchema, type ProductFormValues } from '../schemas/product.schema';
import { useCreateProductMutation, useUpdateProductMutation } from '../queries/use-products-query';
import type { Product } from '../types/product.types';

interface ProductFormDialogProps {
  open: boolean;
  product: Product | null;
  onClose: () => void;
}

const EMPTY_FORM_VALUES: ProductFormValues = {
  sku: '',
  name: '',
  description: '',
  category: '',
  price_vnd: '0',
  stock: 0,
  status: 'draft',
  is_featured: false,
};

export function ProductFormDialog({ open, product, onClose }: ProductFormDialogProps) {
  const isEdit = Boolean(product);
  const createMutation = useCreateProductMutation();
  const updateMutation = useUpdateProductMutation(product?.id ?? '');
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema) as Resolver<ProductFormValues>,
    defaultValues: EMPTY_FORM_VALUES,
  });

  useEffect(() => {
    if (!open) return;
    if (product) {
      reset({
        sku: product.sku,
        name: product.name,
        description: product.description ?? '',
        category: product.category ?? '',
        price_vnd: product.price_vnd,
        stock: product.stock,
        status: product.status,
        is_featured: product.is_featured,
      });
    } else {
      reset(EMPTY_FORM_VALUES);
    }
  }, [open, product, reset]);

  const onSubmit = async (values: ProductFormValues) => {
    const payload = {
      sku: values.sku,
      name: values.name,
      description: values.description ? values.description : null,
      category: values.category ? values.category : null,
      price_vnd: values.price_vnd,
      stock: values.stock,
      status: values.status,
      is_featured: values.is_featured,
    };

    try {
      if (product) {
        await updateMutation.mutateAsync({
          ...payload,
          row_version: product.row_version,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }
      onClose();
    } catch (error) {
      applyFormApiError(error, setError, [
        'sku',
        'name',
        'description',
        'category',
        'price_vnd',
        'stock',
        'status',
        'is_featured',
      ]);
      if (getApiErrorCode(error) === 'PRODUCT_VERSION_CONFLICT') {
        setError('root', {
          type: 'PRODUCT_VERSION_CONFLICT',
          message: 'Dữ liệu đã thay đổi. Hãy đóng biểu mẫu và mở lại bản mới nhất trước khi lưu.',
        });
      }
      if (getApiErrorCode(error) === 'PRODUCT_SKU_ALREADY_EXISTS') {
        setError('sku', { message: 'SKU đã tồn tại trong danh sách sản phẩm' });
      }
    }
  };

  return (
    <Dialog
      open={open}
      title={isEdit ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}
      onClose={onClose}
      dismissDisabled={isPending}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="SKU" required error={errors.sku?.message}>
            <Input {...register('sku')} placeholder="PEN-001" className="uppercase" />
          </FormField>

          <FormField label="Danh mục" error={errors.category?.message}>
            <Input {...register('category')} placeholder="Văn phòng phẩm" />
          </FormField>
        </div>

        <FormField label="Tên sản phẩm" required error={errors.name?.message}>
          <Input {...register('name')} placeholder="Bút bi xanh" />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <FormField label="Giá (VND)" required error={errors.price_vnd?.message}>
            <Input {...register('price_vnd')} inputMode="numeric" />
          </FormField>

          <FormField label="Tồn kho" required error={errors.stock?.message}>
            <Input type="number" min={0} {...register('stock')} />
          </FormField>

          <FormField label="Trạng thái">
            <DropdownSelect
              ariaLabel="Trạng thái"
              value={watch('status')}
              options={[
                { value: 'draft', label: 'Nháp' },
                { value: 'active', label: 'Đang bán' },
                { value: 'archived', label: 'Lưu trữ' },
              ]}
              onChange={(val) =>
                setValue('status', val as ProductFormValues['status'], { shouldDirty: true })
              }
            />
          </FormField>
        </div>

        <FormField label="Mô tả" error={errors.description?.message}>
          <Textarea rows={3} {...register('description')} />
        </FormField>

        <label className="flex items-center gap-2 text-sm text-ink">
          <Checkbox {...register('is_featured')} />
          Sản phẩm nổi bật
        </label>

        {errors.root?.message && (
          <p role="alert" className="text-sm text-danger">
            {errors.root.message}
          </p>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="secondary" disabled={isPending} onClick={onClose}>
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={isPending || errors.root?.type === 'PRODUCT_VERSION_CONFLICT'}
          >
            {isPending ? 'Đang lưu...' : isEdit ? 'Lưu thay đổi' : 'Tạo sản phẩm'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
