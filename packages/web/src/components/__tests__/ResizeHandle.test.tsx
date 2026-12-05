import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ResizeHandle } from "../ResizeHandle";

it.each([['horizontal', 'ArrowRight', 'ArrowLeft'], ['vertical', 'ArrowDown', 'ArrowUp']] as const)(
  'resizes %s panels using the corresponding keyboard arrows', (orientation, increase, decrease) => {
    const onResize = vi.fn();
    render(<ResizeHandle orientation={orientation} label="Размер" onResize={onResize} />);
    const handle = screen.getByRole('button', { name: 'Размер' });
    fireEvent.keyDown(handle, { key: increase });
    fireEvent.keyDown(handle, { key: decrease });
    fireEvent.keyDown(handle, { key: 'Enter' });
    expect(onResize.mock.calls).toEqual([[16], [-16]]);
  },
);
