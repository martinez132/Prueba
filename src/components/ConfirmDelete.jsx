export default function ConfirmDelete({ product, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white p-4 rounded shadow-lg">
        <p>Delete <b>{product.title}</b>?</p>
        <div className="flex gap-2 mt-3">
          <button onClick={onConfirm} className="bg-red-500 text-white px-2 py-1">Yes</button>
          <button onClick={onCancel} className="bg-gray-300 px-2 py-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}