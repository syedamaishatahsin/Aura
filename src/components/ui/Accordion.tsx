import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Minus, Plus } from 'lucide-react';
import type { ReactNode } from 'react';

export interface AccordionItemData {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultValue?: string;
}

export function Accordion({ items, defaultValue }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className="border-t border-[#E5DDD0]"
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className="border-b border-[#E5DDD0]"
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between py-5 text-left text-[18px] font-display text-[#292725] hover:text-[#8A6D3B] transition-colors cursor-pointer">
              <span>{item.title}</span>
              <span className="ml-4 shrink-0 text-[#68625B]" aria-hidden="true">
                <Plus className="w-4 h-4 group-data-[state=open]:hidden" />
                <Minus className="w-4 h-4 hidden group-data-[state=open]:block" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="pb-6 text-[14px] leading-relaxed text-[#68625B] data-[state=open]:animate-fadeIn">
            {item.content}
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
