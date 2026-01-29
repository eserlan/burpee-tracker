import { html, render } from 'lit-html';

type ModalProps = {
  title: string;
  message: string;
  confirmText: string;
  cancelText: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const showConfirmModal = ({
  title,
  message,
  confirmText,
  cancelText,
  onConfirm,
  onCancel
}: ModalProps): void => {
  const container = document.createElement('div');
  document.body.appendChild(container);

  const close = () => {
    render(html``, container);
    container.remove();
  };

  const handleConfirm = () => {
    onConfirm();
    close();
  };

  const handleCancel = () => {
    onCancel();
    close();
  };

  const template = html`
    <div
      class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div
        class="w-full max-w-sm overflow-hidden rounded-3xl bg-slate-900 p-6 shadow-2xl ring-1 ring-white/10 animate-scale-in"
      >
        <h2 class="mb-2 text-xl font-bold text-white">${title}</h2>
        <p class="mb-6 text-slate-300">${message}</p>
        <div class="grid grid-cols-2 gap-4">
          <button
            class="rounded-xl bg-slate-800 py-3 font-semibold text-slate-300 transition active:scale-95 hover:bg-slate-700"
            @click=${handleCancel}
          >
            ${cancelText}
          </button>
          <button
            class="rounded-xl bg-sky-500 py-3 font-semibold text-white transition active:scale-95 hover:bg-sky-400"
            @click=${handleConfirm}
          >
            ${confirmText}
          </button>
        </div>
      </div>
    </div>
  `;

  render(template, container);
};
