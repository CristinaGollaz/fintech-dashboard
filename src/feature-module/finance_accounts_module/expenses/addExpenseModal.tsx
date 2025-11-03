import { DatePicker } from "antd";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { category, paymentMode, paymentStatus } from "../../../core/common/selectOption";
import { useState } from "react";
import { formatCurrency } from "../../../core/common/utils/formatCurrency";
import Swal from "sweetalert2";
import { useExpenses } from "../../../core/hooks/useExpenses";

interface AddExpenseModalProps {
  getModalContainer: () => HTMLElement;
}

const AddExpenseModal = ({ getModalContainer }: AddExpenseModalProps) => {
    const { createExpense } = useExpenses();  

    const [form, setForm] = useState({
        amount: "",
        date: null,
        category: paymentMode[0],
        bankAccount: paymentStatus[0],
        taxDeductible: false, 
        description: "",
    });
 
    const handleChange = (field: string, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
       
        if (!form.amount || !form.date || !form.description || !form.category) {
           Swal.fire({
            icon: "error",
            title: "Missing fields", 
            text: "Please fill out all required fields.",
            });
            return;
        }

        const newExpense = {
            id: null,
            amount: parseFloat(form.amount?.replace(/[^0-9.-]/g, "")),
            date: form.date ? form.date.toISOString() : null,
            categoryId: 1,//form.category.value,
            bankAccountId: 1,//form.bankAccount.value,
            taxDeductible: form.taxDeductible,
            description: form.description,
        };

        createExpense(newExpense as any);
        
        Swal.fire({
        icon: "success",
        title: "Expense Added",
        });
        
        setForm({
            amount: "",
            date: null, 
            category: paymentMode[0],
            bankAccount: paymentStatus[0],
            taxDeductible: false,
            description: "",
        });
    };
    

  return (
    <div className="modal-dialog modal-dialog-centered modal-lg">
    <div className="modal-content">
        <div className="modal-header">
        <h4 className="modal-title">Add New Expense</h4>
        <button
            type="button"
            className="btn-close btn-close-modal custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
        >
            <i className="fa-solid fa-x" />
        </button>
        </div>
        <form onSubmit={handleSubmit} noValidate>
        <div className="modal-body">
            <div className="row">
            <div className="col-md-6">
                <div className="mb-3">
                <label className="form-label">
                    Expense Date
                </label>
                <div className="input-group position-relative mb-3">
                    <DatePicker
                    className="form-control datetimepicker"
                    format={{ format: "MM-DD-YYYY", type: "mask" }}
                    required
                    getPopupContainer={getModalContainer}
                    placeholder="MM-DD-YYYY"
                    suffixIcon={null}
                    value={form.date}
                    onChange={(val) => handleChange("date", val)}
                    />
                    <span className="input-icon-addon fs-16 text-gray-9">
                    <i className="isax isax-calendar-2" />
                    </span>
                </div>
                </div>
            </div>   
            <div className="col-md-6">
                <div className="mb-3">
                <label className="form-label">
                    Category
                </label>
                <CommonSelect
                    options={paymentMode}
                    className="select"
                    defaultValue={paymentMode[0]}
                    value={form.category}
                    onChange={(val) => handleChange("category", val)}
                />
                </div>
            </div>       
        <div className="col-md-6">
            <div className="mb-3">
                <label className="form-label">
                    Amount
                </label>
                <input 
                    type="text"
                    className={`form-control`}
                    required
                    value={form.amount}
                    onChange={(e) => handleChange("amount",formatCurrency(e.target.value))}
                />
                </div>
            </div>
            <div className="col-md-6">
                <div className="mb-3">
                <label className="form-label">
                    Bank Account
                </label>
                <CommonSelect
                    options={paymentStatus}
                    className="select"
                    defaultValue={paymentStatus[0]}
                    value={form.bankAccount}
                    onChange={(val) => handleChange("bankAccount", val)}
                />
                </div>
            </div>
            <div className="col-md-6">
                <div className="form-check form-switch mb-3">
                    <input
                    type="checkbox"
                    className="form-check-input"
                    id="taxDeductible"
                    checked={form.taxDeductible}
                    onChange={(e) => handleChange("taxDeductible", e.target.checked)}
                    />
                    <label className="form-labell" htmlFor="taxDeductible">
                    Tax Deductible
                    </label>
                </div>
            </div>
            <div className="col-md-12">
                <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea 
                    className="form-control"
                    required
                    value={form.description}
                    onChange={(e) => handleChange("description", e.target.value)} 
                />
                </div>
            </div>
            <div className="col-md-12">
                <div className="mb-3">
                <label className="form-label">Attachment</label>
                <div className="row-gap-3 bg-light w-100 rounded p-3">
                    <div className="d-flex align-items-center justify-content-center me-2 flex-shrink-0">
                    <i className="isax isax-folder-open fs-16 text-primary" />
                    </div>
                    <div className="profile-upload text-center">
                    <div className="profile-uploader d-flex align-items-center justify-content-center">
                        <div className="drag-upload-btn me-2 text-dark bg-light border-0 fw-normal fs-14">
                        Drop your files here or{" "}
                        <span className="text-primary border-bottom border-primary">
                            browse
                        </span>
                        <input
                            type="file"
                            className="form-control image-sign"
                            multiple
                        />
                        </div>
                    </div>
                    <p className="fs-13">Maximum size : 50 MB</p>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        <div className="modal-footer d-flex align-items-center justify-content-between gap-1">
            <button
            type="button"
            className="btn btn-outline-white"
            data-bs-dismiss="modal"
            >
            Cancel
            </button>
            <button type="submit" className="btn btn-primary">
            Create
            </button>
        </div>
        </form>
    </div>
    </div>
  );
};

export default AddExpenseModal;
