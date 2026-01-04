import { Categories } from '@/components/shared/categories';
import { Container } from '@/components/shared/container';
import { Filters } from '@/components/shared/filters';
import { ProductCard } from '@/components/shared/product-card';
import { ProductsGroupList } from '@/components/shared/products-group-list';
import { SortPopup } from '@/components/shared/sort-popup';
import { Title } from '@/components/shared/title';

export default function Home() {
	return (
		<>
			<Container className='mt-5'>
				<Title text='Все пиццы' size='lg' className='font-extrabold' />
			</Container>

			<div className='sticky top-0 bg-white py-5 shadow-lg shadow-black/5 z-100'>
				<Container className='flex items-center justify-between '>
					<Categories />
					<SortPopup />
				</Container>
			</div>
			<Container className='mt-10 pb-14'>
				<div className='flex gap-[60px]'>
					<div className='w-[250px]'>
						<Filters />
					</div>
					<div className='flex-1'>
						<div className='flex flex-col gap-16'>
							<ProductsGroupList
								title='Пиццы'
								items={[
									{ id: 1 },
									{ id: 2 },
									{ id: 3 },
									{ id: 4 },
									{ id: 5 },
									{ id: 6 },
								]}
								categoryId={1}
							/>
							<ProductsGroupList
								title='Комбо'
								items={[
									{ id: 8 },
									{ id: 9 },
									{ id: 10 },
									{ id: 11 },
									{ id: 12 },
									{ id: 13 },
								]}
								categoryId={2}
							/>
							{/* <ProductsGroupList title='Пиццы' items={[1, 2, 3, 4, 5]} />
							<ProductsGroupList title='Комбо' items={[1, 2, 3, 4, 5]} /> */}
						</div>

						{/* <div className='flex items-center gap-6 mt-12'>
							<Pagination pageCount={3} />
							<span className='text-sm text-gray-400'>5 из 65</span>
						</div> */}
					</div>
				</div>
			</Container>
		</>
	);
}
