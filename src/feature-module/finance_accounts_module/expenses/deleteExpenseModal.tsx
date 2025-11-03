import Swal from "sweetalert2";
import { useExpenses } from "../../../core/hooks/useExpenses";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { Link } from "react-router";
import { all_routes } from "../../router/all_routes";

interface DeleteExpenseModalProps {
   getModalContainer: () => HTMLElement;
   expenseId: number | null;
}

const DeleteExpenseModal = ({ getModalContainer, expenseId }: DeleteExpenseModalProps) => {
    const { removeExpense } = useExpenses();  
  
    const handleDelete = async () => {
        await removeExpense(expenseId as any);

        await Swal.fire({
        icon: "success",
        title: "Expense Deleted",
        confirmButtonText: "OK",
        });

        const modalEl = document.querySelector(".modal.show");
        if (modalEl) {
        const modal = bootstrap.Modal.getInstance(modalEl);
        modal?.hide();
        }
    };



  return (  

        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Expense</h6>
              <p className="mb-3">Are you sure, you want to delete expense?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to="#" className="btn btn-primary" onClick={handleDelete}>
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
    );
};

export default DeleteExpenseModal;
