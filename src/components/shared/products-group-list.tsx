/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Title } from './title';
import { ProductCard } from './product-card';
import { FC, RefObject, useEffect, useRef } from 'react';
import { useIntersection } from 'react-use';
import { useCategoryStore } from '../../../store/category';

interface Props {
	title: string;
	items: any[];
	className?: string;
	categoryId: number;
}

export const ProductsGroupList: FC<Props> = ({
	title,
	items,
	className,
	categoryId,
}) => {
	const setActiveCategoryId = useCategoryStore(state => state.setActiveId);
	const intersectionRef = useRef<HTMLDivElement>(null);

	const intersection = useIntersection(
		intersectionRef as RefObject<HTMLElement>,
		{
			threshold: 0.4,
		},
	);

	useEffect(() => {
		if (intersection?.isIntersecting) {
			setActiveCategoryId(categoryId);
		}
	}, [categoryId, intersection?.isIntersecting, title, setActiveCategoryId]);

	return (
		<div className={className} id={title} ref={intersectionRef}>
			<Title text={title} size='lg' className='font-extrabold mb-5' />
			<div className='grid grid-cols-3 gap-[50px]'>
				{items.map((item, i) => (
					<ProductCard
						key={item.id}
						name='Маргарита'
						imageUrl='https://images.silpo.ua/v2/products/1600x1600/webp/033ad73f-c5d6-4014-827e-3c778c81e379.png'
						price={390}
						count={i % 2}
					/>
				))}
			</div>
		</div>
	);
};
