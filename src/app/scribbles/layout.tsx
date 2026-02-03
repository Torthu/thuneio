import { View } from "@/components";
import { FlexCol } from "@torthu/jacketui-components";

export default function ScribblesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <View>
      <FlexCol className="gap-6 mx-auto mb-8 p-6">{children}</FlexCol>
      <FlexCol className="text-center text-gray-500 border-t border-gray-500 my-8 py-8">
        &copy; Torstein Thune
      </FlexCol>
    </View>
  );
}
