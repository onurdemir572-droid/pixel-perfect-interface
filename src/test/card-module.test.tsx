import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it } from "vitest";
import { CardModule } from "@/components/card-module";

it("opens the selected card details and closes with the close control", async () => {
  render(<CardModule title="Kutu Profil" image="/profile.png" description="Ürün bilgileri" className="" details={<p>S235</p>}><h3>Kutu Profil</h3></CardModule>);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Kutu Profil detaylarını aç" }));
  expect(await screen.findByRole("dialog", { name: "Kutu Profil" })).toBeVisible();
  expect(screen.getByText("S235")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Pencereyi kapat" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
});