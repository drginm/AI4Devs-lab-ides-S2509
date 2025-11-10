import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FileUpload } from '../components/FileUpload';

describe('FileUpload', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders file upload component', () => {
    render(<FileUpload label="CV" onChange={mockOnChange} />);
    expect(screen.getByLabelText(/cv/i)).toBeInTheDocument();
  });

  it('displays drag and drop message', () => {
    render(<FileUpload label="CV" onChange={mockOnChange} />);
    expect(screen.getByText(/drag and drop your cv here/i)).toBeInTheDocument();
  });

  it('allows file selection via button click', async () => {
    const user = userEvent.setup();
    const file = new File(['test content'], 'test.pdf', { type: 'application/pdf' });

    render(<FileUpload label="CV" onChange={mockOnChange} />);

    const fileInput = screen.getByLabelText(/cv/i) as HTMLInputElement;
    await user.upload(fileInput, file);

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(file);
      expect(screen.getByText('test.pdf')).toBeInTheDocument();
    });
  });

  it('validates file type and rejects invalid files', async () => {
    const user = userEvent.setup();
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    const file = new File(['test content'], 'test.txt', { type: 'text/plain' });

    render(<FileUpload label="CV" onChange={mockOnChange} accept=".pdf,.docx" />);

    const fileInput = screen.getByLabelText(/cv/i) as HTMLInputElement;
    await user.upload(fileInput, file);

    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Only PDF and DOCX files are allowed.');
      expect(mockOnChange).not.toHaveBeenCalled();
    });

    alertSpy.mockRestore();
  });

  it('accepts PDF files', async () => {
    const user = userEvent.setup();
    const file = new File(['test content'], 'test.pdf', { type: 'application/pdf' });

    render(<FileUpload label="CV" onChange={mockOnChange} accept=".pdf,.docx" />);

    const fileInput = screen.getByLabelText(/cv/i) as HTMLInputElement;
    await user.upload(fileInput, file);

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(file);
    });
  });

  it('allows removing selected file', async () => {
    const user = userEvent.setup();
    const file = new File(['test content'], 'test.pdf', { type: 'application/pdf' });

    render(<FileUpload label="CV" onChange={mockOnChange} />);

    const fileInput = screen.getByLabelText(/cv/i) as HTMLInputElement;
    await user.upload(fileInput, file);

    await waitFor(() => {
      expect(screen.getByText('test.pdf')).toBeInTheDocument();
    });

    const removeButton = screen.getByText(/remove file/i);
    await user.click(removeButton);

    await waitFor(() => {
      expect(mockOnChange).toHaveBeenCalledWith(null);
      expect(screen.getByText(/drag and drop your cv here/i)).toBeInTheDocument();
    });
  });

  it('shows error message when provided', () => {
    render(
      <FileUpload
        label="CV"
        onChange={mockOnChange}
        error="File is required"
      />
    );

    expect(screen.getByText(/file is required/i)).toBeInTheDocument();
  });

  it('marks field as required when required prop is true', () => {
    render(<FileUpload label="CV" onChange={mockOnChange} required />);
    
    const requiredIndicator = screen.getByLabelText(/required/i);
    expect(requiredIndicator).toBeInTheDocument();
  });
});

